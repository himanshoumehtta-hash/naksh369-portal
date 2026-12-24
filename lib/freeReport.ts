// Builds the free NAKSH369 Moment Report from the KP engine's blueprint.
// No calculation happens here: placements, cusps and dasha dates all come from the engine.
// The wording comes from lib/reportText.ts (draft for Himanshou's review).
import { PLANET, LAGNA, MOON_SIGN, NAKSHATRA, GIFT, AREAS, GOLDEN, WINDOW, NUMBER, LETTER, CTA, DISCLAIMER } from './reportText';
import { birthNumber, destinyNumber, SIGNS, SIGN_LORDS } from './jyotish';

const GRAHAS = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const NAK_SPAN = 360 / 27;

export interface ReportSection { id: string; title: string; paras: string[]; note?: string; highlight?: boolean }
export interface TimelineRow { from: string; to: string; age: number; lord: string; text: string; now: boolean }
export interface MomentReport {
  version: 'moment-1';
  firstName: string;
  name: string;
  birth: { date: string; time: string | null; place: string; tz: string };
  timeKnown: boolean;
  generated: string;
  engine: string;
  cautions: string[];
  letter: { opening: string; intro: string; freeWill: string; closing: string; signOff: string; title: string };
  glance: [string, string][];
  chapterLine: string;
  sections: ReportSection[];
  timeline: TimelineRow[];
  d1: { firstSign: number; lagnaSign: number | null; planets: { name: string; sign: number; retro: boolean }[] };
  numbers: { birth: number; destiny: number; birthText: string; destinyText: string };
  cta: typeof CTA;
  disclaimer: string[];
}

export const fmtDay = (iso: string) => { const [y, m, d] = iso.slice(0, 10).split('-').map(Number); return `${d} ${MONTHS[m - 1]} ${y}`; };
const ageAt = (dob: string, iso: string) => {
  const [by, bm, bd] = dob.split('-').map(Number); const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return y - by - (m < bm || (m === bm && d < bd) ? 1 : 0);
};
const signIndex = (s: string) => SIGNS.indexOf(s);

export function buildMomentReport(bp: any, ctx: { name: string; dob: string; time: string | null; place: string; tz: string; now?: Date }): MomentReport {
  const now = ctx.now || new Date();
  const nowIso = now.toISOString();
  const iso = (v: any) => (typeof v === 'string' ? v : new Date(v).toISOString());
  const timeKnown = !!ctx.time;
  const name = (ctx.name || '').trim();
  const firstName = name.split(/\s+/)[0] || 'friend';
  const lagna = bp.lagna, moon = bp.luminaries?.moon, sun = bp.luminaries?.sun;
  const run = bp.dasha?.running || {};
  const md = run.mahadasha, ad = run.antardasha, pd = run.pratyantardasha;
  const cautions: string[] = [];

  if (!timeKnown) {
    cautions.push('You did not give a birth time, so this report is read from your Moon sign, and the dates can be out by several months. Add your birth time for a sharper report.');
    const pos = moon ? moon.lon % NAK_SPAN : NAK_SPAN / 2;
    if (pos < 6.6 || NAK_SPAN - pos < 6.6) cautions.push('Your birth star may differ depending on your exact birth time.');
  } else if (bp.birthTimeSensitivity?.lagnaAtRisk) {
    cautions.push('Your rising sign is close to changing at your birth time, so it is worth checking the time on your birth record.');
  }

  // Which houses a planet stands for. With a birth time: KP significations from the engine.
  // Without one: lordship and placement counted from the Moon sign (Chandra lagna).
  const moonIdx = moon ? signIndex(moon.sign) : 0;
  const fromMoon = (h: number) => (moonIdx + h - 1) % 12;
  const planetHouses = (pl: string): number[] => {
    if (timeKnown) return (bp.planets || []).find((p: any) => p.name === pl)?.signifies || [];
    const out = new Set<number>();
    for (let h = 1; h <= 12; h++) if (SIGN_LORDS[fromMoon(h)] === pl) out.add(h);
    const p = (bp.planets || []).find((x: any) => x.name === pl);
    if (p) out.add(((signIndex(p.sign) - moonIdx + 12) % 12) + 1);
    return [...out];
  };
  const hits = (pl: string, houses: number[]) => planetHouses(pl).filter(h => houses.includes(h)).length;
  const strengthOf = (cusp: number) => timeKnown ? bp.cusps?.[cusp - 1]?.subLord : SIGN_LORDS[fromMoon(cusp)];

  // Sub-periods from now, up to twelve years ahead.
  const horizon = new Date(now.getTime() + 12 * 365.25 * 864e5).toISOString();
  const subs: { md: string; lord: string; from: string; to: string; now: boolean }[] = [];
  for (const maha of bp.dasha?.list || []) for (const sub of maha.periods || []) {
    const start = iso(sub.start), end = iso(sub.end);
    if (end < nowIso || start > horizon) continue;
    subs.push({ md: maha.lord, lord: sub.lord, from: sub.from, to: sub.to, now: start <= nowIso });
  }
  const need = timeKnown ? 2 : 1;
  // Plain name for a sub-period; one in a later main period names that period too.
  const label = (s: { md: string; lord: string }) => (md && s.md !== md.lord ? (s.lord === s.md ? `start of your ${s.md} chapter` : `${s.lord} period of your ${s.md} chapter`) : `${s.lord} period`);

  const glance: [string, string][] = [];
  if (timeKnown && lagna) glance.push(['Rising sign', lagna.sign]);
  if (moon) glance.push(['Moon sign', moon.sign], ['Birth star', moon.nakshatra]);
  if (md) glance.push(['Life chapter', `${md.lord} period, to ${fmtDay(md.to).slice(-4)}`]);

  const sections: ReportSection[] = [];
  if (timeKnown && lagna) sections.push({ id: 'self', title: 'Who you are', paras: [`Your rising sign is ${lagna.sign}. ${LAGNA[lagna.sign] || ''}`] });
  if (moon) sections.push({ id: 'moon', title: 'Your inner nature', paras: [`Your Moon is in ${moon.sign}. ${MOON_SIGN[moon.sign] || ''}`, `You were born under ${NAKSHATRA[moon.nakshatra] || moon.nakshatra}`] });

  let chapterLine = '';
  if (md && ad) {
    chapterLine = `You are in a chapter of ${PLANET[md.lord]?.theme}, and until ${fmtDay(ad.to)} ${ad.lord} adds ${PLANET[ad.lord]?.theme}.`;
    const paras = [
      `Since ${fmtDay(md.from)} you have been in your ${md.lord} period, which runs to ${fmtDay(md.to)}. It brings ${PLANET[md.lord]?.theme}.`,
      `Within it, the ${ad.lord} period runs from ${fmtDay(ad.from)} to ${fmtDay(ad.to)}. It is a good season to ${PLANET[ad.lord]?.lean}.`,
    ];
    if (pd) paras.push(`For the next few weeks, until ${fmtDay(pd.to)}, ${pd.lord} adds ${PLANET[pd.lord]?.theme}. Use this time to ${PLANET[pd.lord]?.lean}.`);
    sections.push({ id: 'chapter', title: 'The chapter you are in now', paras });
  }

  // Golden period: the sub-period that most strongly links to growth, recognition and goals.
  let best: (typeof subs)[number] | null = null, bestScore = 0;
  for (const s of subs) {
    const score = hits(s.lord, GOLDEN.houses) * 2 + hits(s.md, GOLDEN.houses);
    if (score > bestScore) { best = s; bestScore = score; }
  }
  if (best && bestScore >= 2) {
    const from = best.now ? nowIso.slice(0, 10) : best.from;
    sections.push({ id: 'golden', title: GOLDEN.title, highlight: true, paras: [GOLDEN.line(label(best), fmtDay(from), fmtDay(best.to), ageAt(ctx.dob, from), ageAt(ctx.dob, best.to)), GOLDEN.act] });
    glance.push(['Golden period', `${fmtDay(from)} to ${fmtDay(best.to)}`]);
  } else {
    sections.push({ id: 'golden', title: GOLDEN.title, highlight: true, paras: [GOLDEN.none] });
  }

  for (const a of AREAS) {
    const pl = strengthOf(a.cusp);
    const w = subs.find(s => hits(s.lord, a.houses) >= need);
    const when = !w ? WINDOW.none : w.now ? WINDOW.now(label(w), fmtDay(w.to), a.act) : WINDOW.next(label(w), fmtDay(w.from), ageAt(ctx.dob, w.from), a.act);
    sections.push({ id: a.id, title: a.title, paras: [`${a.line}${pl && GIFT[pl] ? ` Your chart gives you ${GIFT[pl]} here.` : ''}`, when] });
  }

  const timeline: TimelineRow[] = subs.slice(0, 8).map(s => ({ from: s.now ? nowIso.slice(0, 10) : s.from, to: s.to, age: ageAt(ctx.dob, s.now ? nowIso : s.from), lord: label(s).replace(/^start/, 'Start'), now: s.now, text: `A season of ${PLANET[s.lord]?.theme}.` }));

  const [y, m, d] = ctx.dob.split('-').map(Number);
  const nb = birthNumber(d), nd = destinyNumber(y, m, d);
  glance.push(['Numbers', `Birth ${nb}, destiny ${nd}`]);

  const lagnaSign = timeKnown && lagna ? signIndex(lagna.sign) : null;
  const d1 = {
    lagnaSign,
    firstSign: lagnaSign ?? moonIdx,
    planets: (bp.planets || []).filter((p: any) => GRAHAS.includes(p.name)).map((p: any) => ({ name: p.name, sign: signIndex(p.sign), retro: !!p.retrograde && !['Rahu', 'Ketu'].includes(p.name) })),
  };

  return {
    version: 'moment-1', firstName, name,
    birth: { date: ctx.dob, time: ctx.time, place: ctx.place, tz: ctx.tz },
    timeKnown, generated: nowIso,
    engine: `${bp.engine?.name || 'NAKSH369 KP Engine'} ${bp.engine?.version || ''}`.trim(),
    cautions,
    letter: { opening: LETTER.opening(firstName), intro: LETTER.intro, freeWill: LETTER.freeWill, closing: LETTER.closing, signOff: LETTER.signOff, title: LETTER.title },
    glance, chapterLine, sections, timeline, d1,
    numbers: { birth: nb, destiny: nd, birthText: NUMBER[nb], destinyText: NUMBER[nd] },
    cta: CTA, disclaimer: DISCLAIMER,
  };
}
