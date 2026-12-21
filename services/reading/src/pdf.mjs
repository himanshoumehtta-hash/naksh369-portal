// Turns a Spark or Blueprint reading into a branded PDF (English and other Latin-script languages).
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
const INK = rgb(0.086, 0.086, 0.086), MUT = rgb(0.32, 0.32, 0.32), GOLD = rgb(0.83, 0.68, 0.32);
// Standard PDF fonts only cover Latin text: replace characters they cannot draw.
const safe = s => String(s).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/…/g, '...').replace(/[^\x20-\x7E\xA0-\xFF\n]/g, '');
export const latinOnly = s => !/[^\x00-\x7F\u00A0-\u024F\u2018-\u201D\u2013\u2014\u2026°]/.test(s);

export async function readingPdf(o, r) {
  const doc = await PDFDocument.create();
  const reg = await doc.embedFont(StandardFonts.Helvetica), bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const W = 595, H = 842, M = 56, LH = 15;
  let page, y;
  const newPage = () => { page = doc.addPage([W, H]); y = H - M; page.drawText('NAKSH369', { x: M, y: H - 32, size: 9, font: bold, color: GOLD }); page.drawText(safe(`${o.tierName} reading for ${o.name}`), { x: W - M - 200, y: H - 32, size: 9, font: reg, color: MUT }); };
  const wrap = (text, font, size, width) => {
    const out = [];
    for (const para of safe(text).split('\n')) {
      let line = '';
      for (const w of para.split(/\s+/)) { const t = line ? line + ' ' + w : w; if (font.widthOfTextAtSize(t, size) > width) { out.push(line); line = w; } else line = t; }
      out.push(line);
    }
    return out;
  };
  const write = (text, font = reg, size = 11, color = INK, gap = 6) => {
    for (const l of wrap(text, font, size, W - 2 * M)) { if (y < M + LH) newPage(); page.drawText(l, { x: M, y, size, font, color }); y -= size + 4; }
    y -= gap;
  };
  newPage();
  y -= 60; write(r.title || `${o.tierName} reading`, bold, 24, INK, 10);
  write(`Prepared for ${o.name} · Born ${o.dob}${o.tob ? ' at ' + o.tob : ''} · ${o.place}${o.eventPlace && o.eventPlace !== o.place ? ' · For ' + o.eventPlace : ''}`, reg, 10, MUT, 4);
  write('Written by the NAKSH369 AI system. Guidance for personal reflection, not a prediction.', reg, 10, MUT, 24);
  if (r.table?.length) { write('Your dates and numbers (calculated)', bold, 14, INK, 4); for (const l of r.table) write(l, reg, 11, INK, 2); y -= 14; }
  for (const s of r.sections || []) { if (y < M + 80) newPage(); write(s.heading, bold, 14, INK, 4); write(s.body); }
  return Buffer.from(await doc.save());
}
