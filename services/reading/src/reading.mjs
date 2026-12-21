// Builds the chart facts and asks Gemini for the reading, in the NAKSH369 voice and within the site's rules.
import crypto from 'node:crypto';
import { computeChart, localToUtc, SIGNS, birthNumber, destinyNumber } from './jyotish.mjs';
import { findPlace } from './places.mjs';
import { TIERS } from './config.mjs';
import { gemini } from './gcp.mjs';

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
