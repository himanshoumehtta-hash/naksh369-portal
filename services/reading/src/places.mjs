// Finds a birth place in the website's GeoNames list (public/places, CC BY 4.0), copied into the image at build time.
import fs from 'node:fs';
import path from 'node:path';
const DIR = process.env.PLACES_DIR || path.resolve('places');
let TZ = null;
const cache = {};
function load(letter) {
  if (!TZ) TZ = JSON.parse(fs.readFileSync(path.join(DIR, 'tz.json'), 'utf8'));
  const f = path.join(DIR, (/[a-z]/.test(letter) ? letter : '_') + '.json');
  if (!cache[f]) cache[f] = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : [];
  return cache[f];
}
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
/** "Vile Parle, Mumbai, India" -> best match; tries each comma part, prefers the larger city. */
export function findPlace(text) {
  const parts = text.split(',').map(norm).filter(Boolean);
  for (const p of parts) {
    const rows = load(p[0]).filter(r => norm(r[0]) === p);
    if (rows.length) {
      const r = rows.sort((a, b) => b[5] - a[5])[0];
      return { name: r[0], cc: r[1], lat: r[2], lon: r[3], tz: TZ[r[4]] };
    }
  }
  return null;
}
