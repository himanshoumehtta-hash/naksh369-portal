// Builds the chart facts and asks Gemini for the reading, in the NAKSH369 voice and within the site's rules.
import crypto from 'node:crypto';
import { computeChart, localToUtc, SIGNS, birthNumber, destinyNumber } from './jyotish.mjs';
import { findPlace } from './places.mjs';
import { TIERS } from './config.mjs';
import { gemini } from './gcp.mjs';
import { findWindows, moonOf, carNumerology, PURPOSES } from './muhurat.mjs';

const TIMING_RULES = `Timing reports: the dates, times and numbers below were calculated by the NAKSH369 engine.
- Use only those dates and times, written exactly as given (DD/MM/YYYY and 24-hour times). Never add, move or invent a date, time or number.
- Explain each window in plain words: the weekday, nakshatra and tithi, and why they suit this purpose.
- Say once that a muhurat is a traditional aid for choosing a time, not a promise of any result, and that practical matters (the registry office's hours, the venue, the employer, the car dealer, the law) come first.
- For marriage, suggest the family also confirms the final time with their family priest or astrologer.
- For a car: no advice on which car, loan, price or insurance to choose.`;

/** Facts for timing products: computed windows and numbers, plus a table for the PDF. */
export function timingFacts(o) {
  const place = findPlace(o.eventPlace || o.place);
  if (!place) return { error: 'place' };
  const birthPlace = findPlace(o.place) || place;
  const me = moonOf(o.dob, o.tob, birthPlace);
  const lines = [], table = [];
  const row = (w) => `${w.day}: ${w.from} to ${w.to} (${w.nakshatra}, ${w.tithi}; Rahu Kaal ${w.rahuKaal})`;
  if (o.type === 'muhurat') {
    const people = [me];
    if (o.purpose === 'marriage' && o.partner) { const pp = findPlace(o.partner.place); if (!pp) return { error: 'place' }; people.push(moonOf(o.partner.dob, o.partner.tob, pp)); }
    const res = findWindows(o.purpose, o.from, o.to, place, people, { max: 5 });
    lines.push(`Purpose: ${res.purpose}. Place: ${place.name} (${place.tz}). Range searched: ${o.from.d}/${o.from.m}/${o.from.y} to ${o.to.d}/${o.to.m}/${o.to.y}.`,
      `Birth nakshatra used for Tara bala: ${people.map(p => p.nakName).join(' and ')}.`,
      res.windows.length ? 'Windows found, best first:\n' + res.windows.map((w, i) => `${i + 1}. ${w.date} ${row(w)}`).join('\n') : 'No window met every rule in this range.');
    table.push(...res.windows.map((w, i) => `${i + 1}. ${row(w)}`));
    return { facts: lines.join('\n'), table, found: res.windows.length };
  }
  const c = carNumerology(o, o.from && o.to ? place : null);
  lines.push(`Buyer's birth number ${c.birthNumber}, destiny number ${c.destinyNumber}.`,
    `Plate totals that suit the buyer: ${c.goodRoots.join(', ')}. Totals to avoid: ${c.avoidRoots.join(', ') || 'none'}.`,
    `Colours that suit the buyer: ${c.colours.join(', ')}.`,
    c.plates.length ? 'Plates checked: ' + c.plates.map(p => `${p.plate} totals ${p.root ?? '-'}, ${p.verdict}`).join('; ') : 'No plate numbers given: explain how to check one.',
    c.delivery ? (c.delivery.windows.length ? 'Delivery windows, best first:\n' + c.delivery.windows.map((w, i) => `${i + 1}. ${w.date} ${row(w)}; date number ${w.dateNumber} (${w.dateVerdict})`).join('\n') : 'No delivery window met every rule in this range.') : 'No delivery dates asked for.');
  table.push(...c.plates.map(p => `Plate ${p.plate}: total ${p.root ?? '-'}, ${p.verdict}`), ...(c.delivery?.windows || []).map((w, i) => `Delivery ${i + 1}. ${row(w)}`));
  return { facts: lines.join('\n'), table, found: 1 };
}

const RULES = `You write NAKSH369 readings for Himanshou Mehtta's practice. You are an AI system, and the client has been told that.
Voice: warm, plain, specific to this chart; short paragraphs; no fear, no flattery.
Hard rules, always:
- Guidance for personal reflection, never predictions or guarantees. Say "the chart suggests", "a period that favours", never "will happen".
- Never predict death, lifespan, illness or recovery; never give medical, legal, financial, investment or criminal advice; never name shares, prices, property values, betting, lottery or gambling outcomes; nothing about drugs; never predict an unborn child's sex; never claim to know secrets or the unseen.
- Remedies (mantra, colour, seva, breath, optional gemstone) are optional practices, never fixes, and never something to buy from us.
- If the question needs a doctor, lawyer or financial adviser, say so kindly and answer only the reflective part.
- Use only the chart facts given. If the birth time is unknown, do not discuss the Lagna or houses.
- End with one line: "This reading was written by the NAKSH369 AI system for personal reflection. It is not a prediction, and not medical, legal or financial advice."`;

const TAROT = ['The Fool','The Magician','The High Priestess','The Empress','The Emperor','The Hierophant','The Lovers','The Chariot','Strength','The Hermit','Wheel of Fortune','Justice','The Hanged Man','Death','Temperance','The Devil','The Tower','The Star','The Moon','The Sun','Judgement','The World',
  ...['Wands','Cups','Swords','Pentacles'].flatMap(s => ['Ace','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Page','Knight','Queen','King'].map(r => `${r} of ${s}`))];
export function drawTarot(n = 3) {
  const deck = [...TAROT]; const out = [];
  for (let i = 0; i < n; i++) { const k = crypto.randomInt(deck.length); out.push({ card: deck.splice(k, 1)[0], reversed: crypto.randomInt(2) === 1 }); }
  return out;
}

export function chartFacts(o) {
  const [d, m, y] = o.dob.split('/').map(Number);
  const place = findPlace(o.place);
  if (!place) return { error: 'place' };
  const [hh, mm] = o.tob ? o.tob.split(':').map(Number) : [12, 0];
  const utc = localToUtc(y, m, d, hh, mm, place.tz);
  const c = computeChart(utc, place.lat, place.lon, !!o.tob);
  const f = [
    `Birth: ${o.dob}${o.tob ? ' ' + o.tob : ' (time not known)'} at ${place.name}, ${place.cc} (${place.tz}). Sidereal zodiac, Lahiri ayanamsa, whole-sign houses.`,
    c.lagna ? `Lagna: ${SIGNS[c.lagna.sign]} ${c.lagna.deg.toFixed(1)}°` : 'Lagna: not used (birth time unknown)',
    ...c.planets.map(p => `${p.name}: ${SIGNS[p.sign]} ${p.deg.toFixed(1)}°${p.house ? `, house ${p.house}` : ''}${p.retro ? ', retrograde' : ''}`),
    `Moon nakshatra: ${c.nakshatra.name} pada ${c.nakshatra.pada} (lord ${c.nakshatra.lord})`,
    c.dasha ? `Vimshottari: ${c.dasha.md} mahadasha to ${c.dasha.mdEnd.toISOString().slice(0, 10)}, ${c.dasha.ad} antardasha ${c.dasha.adStart.toISOString().slice(0, 10)} to ${c.dasha.adEnd.toISOString().slice(0, 10)}` : '',
    `Numerology: birth number ${birthNumber(d)}, destiny number ${destinyNumber(y, m, d)}`,
  ].filter(Boolean).join('\n');
  return { facts: f, place };
}

export async function writeReading(o, images = []) {
  if (o.type === 'muhurat' || o.type === 'car') {
    const tf = timingFacts(o);
    if (tf.error) throw Object.assign(new Error('place not found'), { code: 'place' });
    const what = o.type === 'car' ? 'a car numerology report: the buyer\'s numbers, the plates checked, colours, and the delivery windows' : `a muhurat report for ${PURPOSES[o.purpose].label.toLowerCase()}`;
    const user = `Client first name: ${o.name.split(' ')[0]}\nWrite in: ${o.language}\nWrite ${what}, about 800 to 1,200 words.\n\nEngine results:\n${tf.facts}\n\nReturn JSON {"title":string,"sections":[{"heading":string,"body":string}]} with 4 to 6 sections. If no window was found, say so plainly and suggest a wider range.`;
    const raw = await gemini(RULES + '\n' + TIMING_RULES, [{ text: user }], { json: true, maxTokens: 6144 });
    const j = JSON.parse(raw);
    return { title: j.title, sections: j.sections, table: tf.table, allowedDates: (tf.facts.match(/\d{2}\/\d{2}\/\d{4}/g) || []) };
  }
  const cf = chartFacts(o);
  if (cf.error) throw Object.assign(new Error('place not found'), { code: 'place' });
  const t = TIERS[o.tier];
  let extra = '';
  if (o.type === 'tarot') { o.cards = o.cards || drawTarot(o.tier === 'blueprint' ? 10 : 3); extra = 'Tarot cards drawn at random for this reading: ' + o.cards.map(c => c.card + (c.reversed ? ' (reversed)' : '')).join(', ') + '. Read these cards, using the chart only as background.'; }
  if (o.type === 'palmistry') extra = 'Two palm photos are attached. Read the main lines and the hand shape you can actually see; say plainly when a line is not clear in the photo.';
  if (o.type === 'face') extra = 'One front-facing photo is attached. Give a traditional Samudrika Shastra face reading of the features you can see, for reflection only. Never comment on health, age, weight, attractiveness, ethnicity or religion.';
  if (o.type === 'vastu') extra = 'A floor plan is attached, with the client\'s note on where north is. Give Vastu suggestions on layout, room use, colours and placement only; never structural, safety or building advice, and never suggest demolition.';
  if (o.type === 'numerology') extra = 'Lead with the numerology; use the chart only as background.';
  const shape = o.tier === 'ask'
    ? `Answer the one question directly in ${t.words} words: what the chart suggests, why (name the placements), one practical step and the timing window to watch. Plain text for WhatsApp, no headings.`
    : o.tier === 'spark'
      ? `Write one focused reading of ${t.words} words on the client's area of life, with an Activation Stack of three optional practices. Return JSON {"title":string,"sections":[{"heading":string,"body":string}]} with 4 to 6 sections.`
      : `Write a full Blueprint of ${t.words} words: personality and strengths, career and money themes (no financial advice), relationships, the current dasha period and the next three years by year, numerology, and a personal Activation Stack. Return JSON {"title":string,"sections":[{"heading":string,"body":string}]} with 10 to 14 sections.`;
  const user = `Client first name: ${o.name.split(' ')[0]}\nReading: ${t.name}, ${o.type}\nWrite in: ${o.language}\nArea: ${o.area || 'general'}\nQuestion: ${o.question || '(none)'}\n\nChart facts:\n${cf.facts}\n\n${extra}\n\n${shape}`;
  const parts = [{ text: user }, ...images.map(i => ({ inlineData: { mimeType: i.mime, data: i.b64 } }))];
  const raw = await gemini(RULES, parts, { json: o.tier !== 'ask', maxTokens: o.tier === 'blueprint' ? 16384 : 4096 });
  if (o.tier === 'ask') return { text: raw.trim() };
  const j = JSON.parse(raw);
  return { title: j.title, sections: j.sections };
}
