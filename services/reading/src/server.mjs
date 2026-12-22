// NAKSH369 no-touch reading service (Cloud Run).
//   GET/POST /wa/webhook      WhatsApp Cloud API: orders, palm photos, PAID references, DELETE MY DATA
//   POST     /stripe/webhook  Stripe: payment confirmed -> reading written, checked and delivered
//   POST     /tg/webhook      Telegram: your one-tap confirm for manual payments, and held readings
//   POST     /cron/sweep      Cloud Scheduler: deletes delivered orders after RETENTION_DAYS
import http from 'node:http';
import crypto from 'node:crypto';
import { CFG, PRICE, CC_CUR, EURO } from './config.mjs';
import { parseOrder } from './order.mjs';
import * as S from './store.mjs';
import * as WA from './wa.mjs';
import { paymentLink, stripeEvent } from './pay.mjs';
import { writeReading } from './reading.mjs';
import { check } from './guard.mjs';
import { readingPdf, latinOnly } from './pdf.mjs';
import { alertOwner } from './notify.mjs';

const DIAL = [['971','AE'],['91','IN'],['44','GB'],['61','AU'],['65','SG'],['1','US'],['33','FR'],['49','DE'],['34','ES'],['39','IT'],['31','NL'],['353','IE']];
export function currencyFor(phone) {
  const hit = DIAL.filter(([d]) => phone.startsWith(d)).sort((a, b) => b[0].length - a[0].length)[0];
  const cc = hit ? hit[1] : '';
  return CC_CUR[cc] || (EURO.has(cc) ? 'EUR' : 'USD');
}
const money = (cur, n) => `${cur} ${Number.isInteger(n) ? n : n.toFixed(2)}`;
const T = {
  fix: e => `Thank you. To write your reading I still need: ${e.join(', ')}. Please send the form again from naksh369.com, or reply with the missing details.`,
  photos: 'Thank you. For palmistry, please send two clear photos: your left palm and your right palm, in good light, fingers together.',
  face: 'Thank you. For face reading, please send one clear front-facing photo in good light, without glasses or a filter.',
  vastu: 'Thank you. For Vastu, please send a photo or image of the floor plan, and write on it or tell me which side is north.',
  pay: (o, url, amt) => `Thank you, ${o.name.split(' ')[0]}. Your ${o.label || `${o.tierName} reading (${o.type})`} is ${money(o.cur, amt)}.\n\nIt is written by the NAKSH369 AI system from your birth details, not by a person, and there is no call. It is guidance for reflection, not a prediction.\n\n${url ? `Pay securely here: ${url}\nYour reading arrives here on WhatsApp a few minutes after payment.` : 'Pay with the UAE QR on naksh369.com/payment, then reply PAID and your payment reference. Your reading arrives here once the payment is confirmed.'}\n\nReply CANCEL to cancel, or DELETE MY DATA at any time.`,
  paidAck: 'Thank you. Your payment reference is with us; your reading follows as soon as it is confirmed.',
  working: 'Payment received, thank you. Your reading is being written now and will arrive here shortly.',
  held: 'Your reading is taking a little longer than usual. It will arrive here within 24 hours. If you prefer a full refund instead, reply REFUND.',
  place: 'I could not find your place of birth. Please reply with the nearest larger city and the country, for example: Pune, India.',
  deleted: 'Done. Your birth details and readings have been deleted from our records.',
  cancelled: 'Your order is cancelled. Nothing has been charged.',
  refund: 'Your refund request is noted. Refunds go back to your original payment method within 48 hours, as our Refund Policy says.',
};

async function loadOrder(id) { return S.load(`orders/${id}.json`); }
async function saveOrder(o) { o.updated = new Date().toISOString(); await S.save(`orders/${o.id}.json`, o); await S.save(`phones/${o.phone}.json`, { last: o.id }); }
async function lastOrder(phone) { const p = await S.load(`phones/${phone}.json`); return p ? loadOrder(p.last) : null; }

export async function onWhatsApp(msg) {
  const phone = msg.from, text = (msg.text?.body || '').trim();
  if (!(await S.firstTime('wa', msg.id))) return;
  const last = await lastOrder(phone);
  if (/^delete my data$/i.test(text)) {
    for (const k of await S.list('orders/')) { const o = await S.load(k); if (o?.phone === phone) { await S.remove(k); await S.remove(`readings/${o.id}.pdf`); } }
    await S.remove(`phones/${phone}.json`); return WA.sendText(phone, T.deleted);
  }
  if (/^cancel$/i.test(text) && last?.state === 'awaiting_payment') { last.state = 'cancelled'; await saveOrder(last); return WA.sendText(phone, T.cancelled); }
  if (/^refund\b/i.test(text) && last && ['delivered', 'held'].includes(last.state)) { last.refundRequested = new Date().toISOString(); await saveOrder(last); await alertOwner(`Refund asked: order ${last.id}, ${last.tierName}, ${money(last.cur, last.amount)}. Stripe dashboard > Payments to refund.`); return WA.sendText(phone, T.refund); }
  if (msg.type === 'image' && last?.state === 'awaiting_photos') {
    last.photos = [...(last.photos || []), msg.image.id];
    if (msg.image.caption) last.note = msg.image.caption.slice(0, 200);
    if (last.photos.length < (last.need || 2)) { await saveOrder(last); return WA.sendText(phone, 'Thank you. Please send the photo of your other palm.'); }
    return askPayment(last);
  }
  if (/^paid\b/i.test(text) && last?.state === 'awaiting_payment' && CFG.payProvider === 'manual') {
    last.payRef = text.slice(4).trim().slice(0, 80); last.state = 'confirming'; await saveOrder(last);
    await alertOwner(`Payment to confirm: ${money(last.cur, last.amount)} for a ${last.tierName} reading, reference "${last.payRef}". Check your Mashreq app, then tap.`, [{ text: 'Confirm paid', callback_data: 'paid:' + last.id }, { text: 'Not received', callback_data: 'nopay:' + last.id }]);
    return WA.sendText(phone, T.paidAck);
  }
  if (last?.state === 'awaiting_place' && text) { last.place = text.slice(0, 120); if (last.paidAt) { last.state = 'held_retry'; await saveOrder(last); return fulfil(last.id); } return startOrder(last); }
  const parsed = parseOrder(text);
  if (!parsed) return; // ordinary chat: left for you in the WhatsApp inbox
  const o = { ...parsed, id: crypto.randomUUID().slice(0, 8), phone, cur: currencyFor(phone), created: new Date().toISOString() };
  if (o.errors.length) { o.state = 'awaiting_details'; await saveOrder(o); return WA.sendText(phone, T.fix(o.errors)); }
  return startOrder(o);
}

async function startOrder(o) {
  const need = { palmistry: 2, face: 1, vastu: 1 }[o.type] || 0;
  if ((o.photos || []).length < need) { o.state = 'awaiting_photos'; o.need = need; await saveOrder(o); return WA.sendText(o.phone, o.type === 'face' ? T.face : o.type === 'vastu' ? T.vastu : T.photos); }
  return askPayment(o);
}
async function askPayment(o) {
  const { url, amount } = await paymentLink(o);
  Object.assign(o, { amount, payUrl: url, state: 'awaiting_payment' }); await saveOrder(o);
  return WA.sendText(o.phone, T.pay(o, url, amount));
}

export async function fulfil(id) {
  const o = await loadOrder(id);
  if (!o || !['awaiting_payment', 'confirming', 'held_retry'].includes(o.state)) return;
  o.state = 'writing'; o.paidAt = o.paidAt || new Date().toISOString(); await saveOrder(o);
  await WA.sendText(o.phone, T.working);
  let reading, verdict;
  try {
    const images = ['palmistry', 'face', 'vastu'].includes(o.type) && !CFG.testMode ? await Promise.all((o.photos || []).map(WA.downloadMedia)) : [];
    for (let attempt = 0; attempt < 2; attempt++) { reading = await writeReading(o, images); verdict = check(reading); if (verdict.ok) break; }
  } catch (e) {
    if (e.code === 'place') { o.state = 'awaiting_place'; await saveOrder(o); return WA.sendText(o.phone, T.place); }
    verdict = { ok: false, problems: ['error: ' + e.message.slice(0, 200)] };
  }
  if (!verdict.ok) {
    o.state = 'held'; o.problems = verdict.problems; await saveOrder(o);
    await alertOwner(`Reading held for your check: order ${o.id}, ${o.tierName} ${o.type}. Problems: ${verdict.problems.join('; ')}.`, [{ text: 'Try again', callback_data: 'retry:' + o.id }]);
    return WA.sendText(o.phone, T.held);
  }
  if (reading.text) await WA.sendText(o.phone, reading.text);
  else {
    const text = [reading.title, ...reading.sections.flatMap(s => [s.heading, s.body])].join('\n');
    if (latinOnly(text)) {
      const pdf = await readingPdf(o, reading);
      await S.savePdf(`readings/${o.id}.pdf`, pdf);
      await WA.sendPdf(o.phone, pdf, `NAKSH369-${o.tierName}-${o.name.split(' ')[0]}.pdf`, `Your ${o.tierName} reading, written by the NAKSH369 AI system.`);
    } else {
      // Hindi, Arabic and other scripts: sent as WhatsApp messages until the PDF carries those fonts.
      await WA.sendText(o.phone, `*${reading.title}*\n\n` + reading.sections.map(s => `*${s.heading}*\n${s.body}`).join('\n\n'));
    }
  }
  o.state = 'delivered'; o.deliveredAt = new Date().toISOString(); await saveOrder(o);
}

export async function sweep(now = Date.now()) {
  let n = 0;
  for (const k of await S.list('orders/')) {
    const o = await S.load(k);
    const doneAt = Date.parse(o?.deliveredAt || o?.updated || 0);
    if (o && ['delivered', 'cancelled', 'awaiting_details'].includes(o.state) && now - doneAt > CFG.retentionDays * 86400000) { await S.remove(k); await S.remove(`readings/${o.id}.pdf`); n++; }
  }
  return n;
}

const readBody = req => new Promise((res, rej) => { const c = []; req.on('data', d => c.push(d)); req.on('end', () => res(Buffer.concat(c).toString('utf8'))); req.on('error', rej); });
const later = p => p.catch(e => console.error('background', e));

export const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const done = (code, body = 'ok') => { res.writeHead(code, { 'Content-Type': 'text/plain' }); res.end(body); };
  try {
    if (req.method === 'GET' && url.pathname === '/healthz') return done(200);
    if (req.method === 'GET' && ['/paid', '/cancelled'].includes(url.pathname)) return done(200, url.pathname === '/paid' ? 'Payment received. Your NAKSH369 reading will arrive on WhatsApp shortly. You can close this page.' : 'Payment cancelled. Nothing was charged.');
    if (req.method === 'GET' && url.pathname === '/wa/webhook') {
      return url.searchParams.get('hub.verify_token') === CFG.waVerify && CFG.waVerify ? done(200, url.searchParams.get('hub.challenge') || '') : done(403, 'no');
    }
    const raw = await readBody(req);
    if (req.method === 'POST' && url.pathname === '/wa/webhook') {
      if (!WA.validSignature(raw, req.headers['x-hub-signature-256'])) return done(401, 'bad signature');
      const msgs = JSON.parse(raw).entry?.flatMap(e => e.changes?.flatMap(c => c.value?.messages || []) || []) || [];
      done(200); for (const m of msgs) await later(onWhatsApp(m)); return;
    }
    if (req.method === 'POST' && url.pathname === '/stripe/webhook') {
      const ev = stripeEvent(raw, req.headers['stripe-signature']);
      if (!ev) return done(400, 'bad signature');
      done(200);
      if (ev.type === 'checkout.session.completed' && ev.data.object.payment_status === 'paid' && await S.firstTime('stripe', ev.id)) await later(fulfil(ev.data.object.metadata.order_id));
      return;
    }
    if (req.method === 'POST' && url.pathname === '/tg/webhook') {
      if (!CFG.tgToken || !CFG.tgSecret || req.headers['x-telegram-bot-api-secret-token'] !== CFG.tgSecret) return done(401, 'no');
      const cb = JSON.parse(raw).callback_query;
      done(200);
      if (!cb || String(cb.message?.chat?.id) !== String(CFG.tgChat)) return; // only your own chat can confirm
      const [act, id] = String(cb.data).split(':');
      const o = await loadOrder(id); if (!o) return;
      if (act === 'paid' && o.state === 'confirming') await later(fulfil(id));
      if (act === 'nopay' && o.state === 'confirming') { o.state = 'awaiting_payment'; await saveOrder(o); await later(WA.sendText(o.phone, 'We could not find that payment yet. Please check the reference and reply PAID with it again.')); }
      if (act === 'retry' && o.state === 'held') { o.state = 'held_retry'; await saveOrder(o); await later(fulfil(id)); }
      return;
    }
    if (req.method === 'POST' && url.pathname === '/cron/sweep') { if (!CFG.cronToken || req.headers['x-cron-token'] !== CFG.cronToken) return done(401, 'no'); return done(200, 'deleted ' + await sweep()); }
    return done(404, 'not found');
  } catch (e) { console.error(e); if (!res.headersSent) done(500, 'error'); }
});
if (process.argv[1] && process.argv[1].endsWith('server.mjs')) server.listen(Number(process.env.PORT || 8080), () => console.log('NAKSH369 reading service on', process.env.PORT || 8080));
