// Free 2027 Personal Year Map (lead magnet on /free-chart). Draft for Himanshou's review.
// The dasha periods come from NAKSH369's own KP engine (the same blueprint as the free Life Map).
// The personal year number is plain numerology from the date of birth. No paid API or AI model is used.
// Wording follows the NAKSH369 communication standard: positive, practical, honest, no guarantees.
import { PLANET } from './reportText';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmtMonth = (iso: string) => { const [y, m] = iso.slice(0, 7).split('-').map(Number); return `${MONTHS[m - 1]} ${y}`; };
const digits = (n: number) => String(n).split('').reduce((a, c) => a + Number(c), 0);
const reduce = (n: number) => { while (n > 9) n = digits(n); return n; };

export const YEAR_THEME: Record<number, string> = {
  1: 'a year of new beginnings and fresh starts',
  2: 'a year of partnership, patience and building trust',
  3: 'a year of expression, creativity and connection',
  4: 'a year of steady foundations and practical progress',
  5: 'a year of change, movement and new experiences',
  6: 'a year of care, home and responsibility',
  7: 'a year of reflection, learning and inner growth',
  8: 'a year of achievement, money matters and stepping up',
  9: 'a year of completion, letting go and making room for what comes next',
};

export const YEAR_ACTIONS: Record<number, [string, string, string]> = {
  1: ['Write one clear goal for 2027 in a single sentence, and take the first step on it in January.', 'Start one new habit or skill and keep it for 30 days.', 'Say yes to one opportunity that puts your work in front of new people.'],
  2: ['Choose one relationship to invest in, and set a monthly time to talk.', 'Find a partner or mentor for your main goal this year.', 'Give one big decision more time, and gather two pieces of good advice before you commit.'],
  3: ['Share your work or ideas in public once a month.', 'Pick one creative project and finish it by June.', 'Reconnect with three people who give you energy.'],
  4: ['Build a simple weekly routine and track it for 12 weeks.', 'Fix one system that slows you down: money, health or home.', 'Break your main goal into 12 monthly steps.'],
  5: ['Test one new market, place or method with a small trial first.', 'Plan one trip or change of scene that refreshes you.', 'Review your commitments and let go of one that no longer fits.'],
  6: ['Plan regular, protected time with the people closest to you.', 'Improve one thing about your home or workspace.', 'Offer your help where it is needed, and set clear limits so it stays a joy.'],
  7: ['Choose one subject to study properly this year.', 'Keep a short weekly reflection: what worked, what you learned, what is next.', 'Protect quiet time each week for thinking and rest.'],
  8: ['Set a money target for 2027 and review it on the first of each month.', 'Ask for the role, price or recognition your work has earned.', 'Write down one key process so it can run without you.'],
  9: ['Finish or close three things that are still open.', 'Clear out what you have outgrown, at home and at work.', 'Give back: teach, mentor or volunteer once a month.'],
};

export interface YearPeriod { label: string; dates: string }
export interface YearMap {
  year: number;
  personalYear: number;
  theme: string;
  periods: YearPeriod[];
  insight: string;
  actions: [string, string, string];
  note: string;
}

export function buildYearMap(bp: any, ctx: { dob: string; timeKnown: boolean; year?: number }): YearMap | undefined {
  const year = ctx.year || 2027;
  const [, m, d] = ctx.dob.split('-').map(Number);
  if (!m || !d) return undefined;
  const py = reduce(reduce(digits(d)) + reduce(digits(m)) + reduce(digits(year)));
  const iso = (v: any) => (typeof v === 'string' ? v : new Date(v).toISOString());
  const yStart = `${year}-01-01`, yEnd = `${year}-12-31T23:59:59Z`, yMid = `${year}-07-01`;

  // Engine sub-periods that overlap the year, and the one running at mid-year.
  const periods: YearPeriod[] = [];
  let midLord = '', midMaha = '';
  for (const maha of bp?.dasha?.list || []) for (const sub of maha.periods || []) {
    const start = iso(sub.start), end = iso(sub.end);
    if (end < yStart || start > yEnd) continue;
    const label = sub.lord === maha.lord ? `${maha.lord} period (start of your ${maha.lord} chapter)` : `${sub.lord} period of your ${maha.lord} chapter`;
    periods.push({ label, dates: `${fmtMonth(start)} to ${fmtMonth(end)}` });
    if (start <= yMid && end > yMid) { midLord = sub.lord; midMaha = maha.lord; }
  }
  const p = PLANET[midLord];
  const theme = YEAR_THEME[py];
  const insight = p
    ? `For you, ${year} is ${theme}. Most of the year runs through the ${midLord} period of your ${midMaha} chapter, which favours ${p.theme}. A good way to use it: ${p.lean}. Go gently with one thing: ${p.care}.`
    : `For you, ${year} is ${theme}.`;
  const note = (ctx.timeKnown ? '' : 'You did not give a birth time, so the period dates are approximate. ')
    + 'These are themes to plan around, not predictions, and no result is guaranteed. If a part of the year feels slower, it may be a better period for preparation and reflection. Consider taking the next step once you feel ready.';
  return { year, personalYear: py, theme, periods: periods.slice(0, 3), insight, actions: YEAR_ACTIONS[py], note };
}
