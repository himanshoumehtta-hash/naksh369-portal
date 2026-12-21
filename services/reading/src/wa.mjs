// WhatsApp Cloud API (Meta). In test mode nothing is sent: messages are only logged.
import crypto from 'node:crypto';
import { CFG } from './config.mjs';
const base = () => `https://graph.facebook.com/${CFG.graph}/${CFG.waPhoneId}`;
const auth = () => ({ Authorization: 'Bearer ' + CFG.waToken });
export const sent = []; // last messages, for tests

export function validSignature(raw, header) {
  if (!CFG.waAppSecret || !header) return false;
  const want = 'sha256=' + crypto.createHmac('sha256', CFG.waAppSecret).update(raw).digest('hex');
  return want.length === header.length && crypto.timingSafeEqual(Buffer.from(want), Buffer.from(header));
}
async function post(body) {
  if (CFG.testMode) { sent.push(body); console.log('[test mode] WhatsApp', JSON.stringify(body).slice(0, 300)); return; }
  const r = await fetch(base() + '/messages', { method: 'POST', headers: { ...auth(), 'Content-Type': 'application/json' }, body: JSON.stringify({ messaging_product: 'whatsapp', ...body }) });
  if (!r.ok) throw new Error('WhatsApp ' + r.status + ' ' + (await r.text()).slice(0, 300));
}
export async function sendText(to, text) {
  for (let i = 0; i < text.length; i += 4000) await post({ to, type: 'text', text: { body: text.slice(i, i + 4000), preview_url: true } });
}
export async function sendPdf(to, buf, filename, caption) {
  if (CFG.testMode) { sent.push({ to, type: 'document', filename, caption, bytes: buf.length }); console.log('[test mode] PDF', filename, buf.length); return; }
  const fd = new FormData();
  fd.append('messaging_product', 'whatsapp'); fd.append('type', 'application/pdf');
  fd.append('file', new Blob([buf], { type: 'application/pdf' }), filename);
  const up = await fetch(base() + '/media', { method: 'POST', headers: auth(), body: fd });
  if (!up.ok) throw new Error('WhatsApp media ' + up.status);
  const { id } = await up.json();
  await post({ to, type: 'document', document: { id, filename, caption } });
}
export async function downloadMedia(mediaId) {
  const m = await (await fetch(`https://graph.facebook.com/${CFG.graph}/${mediaId}`, { headers: auth() })).json();
  const r = await fetch(m.url, { headers: auth() });
  return { mime: m.mime_type, b64: Buffer.from(await r.arrayBuffer()).toString('base64') };
}
