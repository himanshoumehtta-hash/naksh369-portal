// Google Cloud access through the Cloud Run service account (metadata server): no keys in code.
import { CFG } from './config.mjs';
let tok = { v: '', exp: 0 };
export async function token() {
  if (tok.v && Date.now() < tok.exp - 60000) return tok.v;
  const r = await fetch('http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token', { headers: { 'Metadata-Flavor': 'Google' } });
  if (!r.ok) throw new Error('metadata token ' + r.status);
  const j = await r.json(); tok = { v: j.access_token, exp: Date.now() + j.expires_in * 1000 }; return tok.v;
}
const enc = encodeURIComponent;
export async function putObject(name, body, type = 'application/json') {
  const r = await fetch(`https://storage.googleapis.com/upload/storage/v1/b/${CFG.bucket}/o?uploadType=media&name=${enc(name)}`, { method: 'POST', headers: { Authorization: 'Bearer ' + await token(), 'Content-Type': type }, body });
  if (!r.ok) throw new Error('GCS put ' + r.status + ' ' + await r.text());
}
export async function getJson(name) {
  const r = await fetch(`https://storage.googleapis.com/storage/v1/b/${CFG.bucket}/o/${enc(name)}?alt=media`, { headers: { Authorization: 'Bearer ' + await token() } });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('GCS get ' + r.status);
  return r.json();
}
export async function listNames(prefix) {
  const r = await fetch(`https://storage.googleapis.com/storage/v1/b/${CFG.bucket}/o?prefix=${enc(prefix)}`, { headers: { Authorization: 'Bearer ' + await token() } });
  if (!r.ok) throw new Error('GCS list ' + r.status);
  return ((await r.json()).items || []).map(i => i.name);
}
export async function del(name) {
  await fetch(`https://storage.googleapis.com/storage/v1/b/${CFG.bucket}/o/${enc(name)}`, { method: 'DELETE', headers: { Authorization: 'Bearer ' + await token() } });
}
/** Gemini on Vertex AI, billed to the Google Cloud credit. parts: [{text}] or [{inlineData:{mimeType,data}}] */
export async function gemini(system, parts, { json = false, maxTokens = 8192 } = {}) {
  const url = `https://${CFG.region}-aiplatform.googleapis.com/v1/projects/${CFG.project}/locations/${CFG.region}/publishers/google/models/${CFG.model}:generateContent`;
  const body = { systemInstruction: { parts: [{ text: system }] }, contents: [{ role: 'user', parts }], generationConfig: { temperature: 0.7, maxOutputTokens: maxTokens, ...(json ? { responseMimeType: 'application/json' } : {}) } };
  const r = await fetch(url, { method: 'POST', headers: { Authorization: 'Bearer ' + await token(), 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error('Gemini ' + r.status + ' ' + (await r.text()).slice(0, 300));
  const j = await r.json();
  return (j.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('');
}
