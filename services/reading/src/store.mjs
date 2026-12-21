// Orders live in your Cloud Storage bucket (orders/<id>.json). Without a bucket (local tests) they stay in memory.
import { CFG } from './config.mjs';
import * as G from './gcp.mjs';
const mem = new Map();
const useMem = () => !CFG.bucket;
export async function save(name, obj) { if (useMem()) { mem.set(name, JSON.parse(JSON.stringify(obj))); return; } await G.putObject(name, JSON.stringify(obj)); }
export async function load(name) { if (useMem()) return mem.has(name) ? JSON.parse(JSON.stringify(mem.get(name))) : null; return G.getJson(name); }
export async function list(prefix) { if (useMem()) return [...mem.keys()].filter(k => k.startsWith(prefix)); return G.listNames(prefix); }
export async function remove(name) { if (useMem()) { mem.delete(name); return; } await G.del(name); }
/** True the first time an id is seen (WhatsApp and Stripe can deliver the same event twice). */
export async function firstTime(kind, id) {
  const k = `seen/${kind}/${id}`;
  if (await load(k)) return false;
  await save(k, { at: new Date().toISOString() });
  return true;
}
export const savePdf = async (name, buf) => { if (useMem()) { mem.set(name, buf.length); return; } await G.putObject(name, buf, 'application/pdf'); };
