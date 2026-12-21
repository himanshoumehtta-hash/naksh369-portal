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
  const typeM = head.match(/· (Astrology|Numerology|Tarot|Palmistry|Face reading|Vastu|Car numerology|Muhurat: (?:property|marriage|interview))\*/i);
  const dob = field(text, 'DOB', 'Date of birth');
  const tob = field(text, 'Time', 'Time of birth');
  const q = (text.match(/\*Question:\*\s*\n([\s\S]*?)(\n\n|\n\*Consent|$)/) || [])[1] || '';
  const consent = field(text, 'Consent');
  const o = {
    tier, tierName: TIERS[tier].name,
    type: ({ 'face reading': 'face', 'car numerology': 'car' }[(typeM ? typeM[1] : 'Astrology').toLowerCase()] || (typeM ? typeM[1] : 'Astrology').toLowerCase().replace(/^muhurat: .*/, 'muhurat')),
    purpose: ((typeM ? typeM[1] : '').match(/muhurat: (\w+)/i) || [])[1]?.toLowerCase() || '',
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
  if (tier === 'ask' && o.question.length < 15 && !['muhurat', 'car'].includes(o.type)) errors.push('your question');
  if (o.type === 'muhurat' || o.type === 'car') {
    const dmy = (s) => { const m = (s || '').match(/^(\d{2})\/(\d{2})\/(\d{4})$/); return m ? { d: +m[1], m: +m[2], y: +m[3] } : null; };
    o.from = dmy(field(text, 'From')); o.to = dmy(field(text, 'To'));
    o.eventPlace = field(text, 'Event place') || o.place;
    o.plates = field(text, 'Plates').split(/[,;]/).map(x => x.trim()).filter(Boolean);
    if (o.type === 'muhurat' || o.from || o.to) {
      const ms = (x) => Date.UTC(x.y, x.m - 1, x.d);
      const today = Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), new Date().getUTCDate());
      if (!o.from || !o.to) errors.push('the date range (From and To, DD/MM/YYYY)');
      else if (ms(o.to) < ms(o.from) || ms(o.from) < today - 86400000 || (ms(o.to) - ms(o.from)) / 86400000 > 90) errors.push('a date range from today, up to 90 days long');
    }
    if (o.purpose === 'marriage') {
      o.partner = { name: field(text, 'Partner') || 'Partner', dob: field(text, 'Partner DOB'), tob: field(text, 'Partner time'), place: field(text, 'Partner place') };
      if (/not known/i.test(o.partner.tob)) o.partner.tob = '';
      if (!/^\d{2}\/\d{2}\/\d{4}$/.test(o.partner.dob) || !o.partner.place) errors.push("your partner's date and place of birth");
    }
  }
  if (o.type === 'car') o.label = 'Car numerology report';
  if (o.type === 'muhurat') o.label = 'Muhurat report for ' + ({ property: 'property registration', marriage: 'marriage', interview: 'your interview' }[o.purpose] || 'your event');
  o.errors = errors;
  return o;
}
