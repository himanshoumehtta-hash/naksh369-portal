// Reads an order from the WhatsApp message the website pre-fills (homepage Ask form or the /free-chart booking form).
import { TIERS } from './config.mjs';

const field = (txt, ...labels) => {
  for (const l of labels) {
    const m = txt.match(new RegExp('\\*' + l + ':\\*\\s*([^\\n]*)', 'i'));
    if (m) return m[1].trim();
  }
  return '';
};

export function parseOrder(text) {
  if (!/^\*NAKSH369 · /.test(text || '')) return null;
  const head = text.split('\n')[0];
  const tier = /· Blueprint/i.test(head) ? 'blueprint' : /· Spark/i.test(head) ? 'spark' : /· Ask/i.test(head) ? 'ask' : null;
  if (!tier) return null;
  const typeM = head.match(/· (Astrology|Numerology|Tarot|Palmistry|Face reading|Vastu)\*/i);
  const dob = field(text, 'DOB', 'Date of birth');
  const tob = field(text, 'Time', 'Time of birth');
  const q = (text.match(/\*Question:\*\s*\n([\s\S]*?)(\n\n|\n\*Consent|$)/) || [])[1] || '';
  const consent = field(text, 'Consent');
  const o = {
    tier, tierName: TIERS[tier].name,
    type: ({ 'face reading': 'face' }[(typeM ? typeM[1] : 'Astrology').toLowerCase()] || (typeM ? typeM[1] : 'Astrology').toLowerCase()),
    name: field(text, 'Name') || 'Friend',
    dob, tob: /not known/i.test(tob) ? '' : tob,
    place: field(text, 'Place', 'Place of birth'),
    area: field(text, 'Area'),
    language: field(text, 'Language') || 'English',
    question: q.trim(),
    consent,
  };
  const errors = [];
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(o.dob)) errors.push('date of birth (DD/MM/YYYY)');
  if (o.tob && !/^\d{1,2}:\d{2}$/.test(o.tob)) errors.push('time of birth (HH:MM)');
  if (!o.place) errors.push('place of birth');
  if (!/accepted/i.test(consent)) errors.push('consent');
  if (tier === 'ask' && o.question.length < 15) errors.push('your question');
  o.errors = errors;
  return o;
}
