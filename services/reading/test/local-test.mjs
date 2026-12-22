// Runs the whole flow in test mode with Gemini, WhatsApp and Stripe faked: no network, nothing sent, nothing charged.
// Usage (after npm install): TEST_MODE=true node test/local-test.mjs
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
process.env.TEST_MODE = 'true'; process.env.PAY_PROVIDER = 'stripe';
process.env.WA_APP_SECRET = 'wa-secret'; process.env.STRIPE_WEBHOOK_SECRET = 'whsec_test';
const gcp = await import('../src/gcp.mjs');
const { parseOrder } = await import('../src/order.mjs');
const { check } = await import('../src/guard.mjs');
const WA = await import('../src/wa.mjs');
const { stripeEvent } = await import('../src/pay.mjs');
const srv = await import('../src/server.mjs');
const S = await import('../src/store.mjs');

const askMsg = `*NAKSH369 · Ask · AED 19*\n\n*Name:* Test Client\n*DOB:* 03/10/1980\n*Time:* 01:53\n*Place:* Mumbai, India\n*Area:* Career\n\n*Question:*\nShould I take the regional role offered to me next year?\n\n*Consent:* Terms and Conditions, Legal Disclaimer and Privacy Policy (version 21 Dec 2026): read, agreed to and accepted on naksh369.com at 2026-12-21 15:00 UTC\n\nPlease share payment link.\n\n— naksh369.com`;
const o = parseOrder(askMsg);
assert.equal(o.tier, 'ask'); assert.equal(o.dob, '03/10/1980'); assert.equal(o.place, 'Mumbai, India'); assert.deepEqual(o.errors, []);
assert.equal(parseOrder('hello'), null);
assert.ok(parseOrder(askMsg.replace(/\*Consent:\*[^\n]*/, '')).errors.includes('consent'));
console.log('order parsing ok');

assert.equal(check({ text: 'You will definitely get the job. ' + 'x'.repeat(500) }).ok, false);
assert.equal(check({ text: 'The chart suggests a good window. '.repeat(20) + 'This reading was written by the NAKSH369 AI system for personal reflection.' }).ok, true);
assert.ok(check({ text: 'Buy shares of X now. '.repeat(30) + 'written by the NAKSH369 AI system' }).problems.includes('shares or investments'));
console.log('safety check ok');

const raw = JSON.stringify({ a: 1 });
assert.equal(WA.validSignature(raw, 'sha256=' + crypto.createHmac('sha256', 'wa-secret').update(raw).digest('hex')), true);
assert.equal(WA.validSignature(raw, 'sha256=00'), false);
const t = Math.floor(Date.now() / 1000), ev = JSON.stringify({ id: 'evt_1', type: 'checkout.session.completed' });
assert.ok(stripeEvent(ev, `t=${t},v1=` + crypto.createHmac('sha256', 'whsec_test').update(`${t}.${ev}`).digest('hex')));
assert.equal(stripeEvent(ev, `t=${t},v1=deadbeef`), null);
assert.equal(srv.currencyFor('971501234567'), 'AED'); assert.equal(srv.currencyFor('6591234567'), 'SGD'); assert.equal(srv.currencyFor('4479'), 'GBP');
console.log('signatures and currency ok');

// End to end with a fake Gemini
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init) => {
  if (String(url).includes('metadata.google.internal')) return new Response(JSON.stringify({ access_token: 't', expires_in: 3600 }));
  if (String(url).includes('aiplatform.googleapis.com')) {
    const body = JSON.parse(init.body); const prompt = body.contents[0].parts[0].text;
    assert.ok(/Lagna: /.test(prompt) && /Moon nakshatra/.test(prompt), 'chart facts in prompt');
    const text = 'The chart suggests the coming months favour a measured move. '.repeat(12) + '\nThis reading was written by the NAKSH369 AI system for personal reflection. It is not a prediction, and not medical, legal or financial advice.';
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text }] } }] }));
  }
  return realFetch(url, init);
};
await srv.onWhatsApp({ id: 'm1', from: '971501234567', type: 'text', text: { body: askMsg } });
const ord = await S.load((await S.list('orders/'))[0]);
assert.equal(ord.state, 'awaiting_payment'); assert.equal(ord.cur, 'AED'); assert.equal(ord.amount, 9);
assert.ok(WA.sent.at(-1).text.body.includes('written by the NAKSH369 AI system'));
await srv.onWhatsApp({ id: 'm1', from: '971501234567', type: 'text', text: { body: askMsg } }); // duplicate webhook
assert.equal((await S.list('orders/')).length, 1);
await srv.fulfil(ord.id);
const done = await S.load(`orders/${ord.id}.json`);
assert.equal(done.state, 'delivered');
assert.ok(WA.sent.at(-1).text.body.includes('measured move'));
console.log('ask flow ok: order -> payment link -> paid -> AI reading -> safety check -> delivered');

// Blueprint PDF
globalThis.fetch = async (url, init) => {
  if (String(url).includes('metadata')) return new Response(JSON.stringify({ access_token: 't', expires_in: 3600 }));
  const sections = Array.from({ length: 12 }, (_, i) => ({ heading: `Section ${i + 1}`, body: 'The chart suggests steady growth through careful choices. '.repeat(40) }));
  sections.push({ heading: 'Note', body: 'This reading was written by the NAKSH369 AI system for personal reflection.' });
  return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify({ title: 'Your Blueprint', sections }) }] } }] }));
};
await srv.onWhatsApp({ id: 'm2', from: '6591234567', type: 'text', text: { body: askMsg.replace('· Ask · AED 19', '· Blueprint · S$52') } });
const bp = (await Promise.all((await S.list('orders/')).map(k => S.load(k)))).find(x => x.tier === 'blueprint');
assert.equal(bp.cur, 'SGD'); assert.equal(bp.amount, 24.99);
await srv.fulfil(bp.id);
const pdfMsg = WA.sent.at(-1);
assert.equal(pdfMsg.type, 'document'); assert.ok(pdfMsg.bytes > 10000);
console.log('blueprint flow ok: PDF of', pdfMsg.bytes, 'bytes');

await srv.onWhatsApp({ id: 'm3', from: '6591234567', type: 'text', text: { body: 'DELETE MY DATA' } });
assert.ok(!(await Promise.all((await S.list('orders/')).map(k => S.load(k)))).some(x => x.phone === '6591234567'));
console.log('delete my data ok');
console.log('ALL TESTS PASSED');
