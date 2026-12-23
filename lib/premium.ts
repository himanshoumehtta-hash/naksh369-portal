import { PRICES } from '@/lib/currency';
// NAKSH369 Private Advisory: offers, prices, markets and copy for the premium pages.
// Prices are AED (proposed in the "Positioning and high-ticket client plan", 20 Dec 2026; fit call and 90-day programme set by Himanshou on 22 Dec 2026; programme named Growth Blueprint on 23 Dec 2026)
// converted at the UAE Central Bank rates of 14 Dec 2026 and rounded. Edit here to change them.

export type PCur = 'AED' | 'USD' | 'GBP' | 'EUR' | 'SGD' | 'AUD';
export const PCURS: PCur[] = ['AED', 'USD', 'GBP', 'EUR', 'SGD', 'AUD'];
const SIGN: Record<PCur, string> = { AED: 'AED ', USD: 'US$', GBP: '£', EUR: '€', SGD: 'S$', AUD: 'A$' };

export type OfferId = 'dr' | 'tb' | 'lt' | 'fa' | 'cf';
export const PRICE: Record<OfferId, Record<PCur, number>> = {
  dr: { AED: 750, USD: 205, GBP: 160, EUR: 190, SGD: 265, AUD: 315 },
  tb: { AED: 4500, USD: 1250, GBP: 950, EUR: 1150, SGD: 1600, AUD: 1900 },
  lt: { AED: 7500, USD: 2050, GBP: 1575, EUR: 1900, SGD: 2650, AUD: 3150 },
  fa: { AED: 48000, USD: 13100, GBP: 10100, EUR: 12200, SGD: 17000, AUD: 20200 },
  cf: { AED: 12500, USD: 3400, GBP: 2650, EUR: 3150, SGD: 4400, AUD: 5250 },
};
export function fmt(cur: PCur, n: number) { return SIGN[cur] + n.toLocaleString('en-US'); }
export function price(id: OfferId, cur: PCur) { return fmt(cur, PRICE[id][cur]); }

/** Premium pages show no INR: India visitors see US dollars. */
export function toPCur(c: string): PCur { return (PCURS as string[]).includes(c) ? (c as PCur) : 'USD'; }

export type Offer = { id: OfferId; step: string; name: string; who: string; gets: string[]; unit: string; note?: string };
export const OFFERS: Offer[] = [
  { id: 'dr', step: 'Start here', name: 'Free 20-Minute Fit Call', who: 'Your decision or goal, and whether the Growth Blueprint fits.', gets: ['One 20-minute video call', 'A clear answer on whether the programme fits, and your next step', 'No fee: the price shown is what this call is worth'], unit: 'one call' },
  { id: 'tb', step: 'Core', name: 'Career or Venture Timing Blueprint', who: 'The next three years of your career or business.', gets: ['A written three-year timing view', 'Two 45-minute video sessions', 'The windows to watch for moves, launches and signings'], unit: 'one engagement' },
  { id: 'lt', step: 'Programme', name: 'Growth Blueprint (90 days)', who: 'A career or leadership move, a business that needs to grow, or a new chapter after 40.', gets: ['12 weekly one-to-one sessions', 'Himanshou strategises and hand-holds. You lead the change.', 'Timing windows and WhatsApp check-ins between sessions'], unit: '90 days' },
  { id: 'fa', step: 'By application', name: 'Founder Annual Advisory', who: 'Founders and owners who want a standing sounding board.', gets: ['A 60-minute call every month', 'Dates for launches, signings and big announcements', 'Name checks for new ventures, priority WhatsApp'], unit: 'a year', note: 'or the Blueprint fee each month' },
];
export const COUPLES = { id: 'cf' as OfferId, name: 'Couples and family', text: 'Marriage, compatibility, parenting teenagers and big family moves, read from the family’s birth charts, in a Couples Intensive or an Extended Couples Programme.' };

export type Market = {
  slug: 'dubai' | 'singapore' | 'australia' | 'london' | 'usa';
  label: string; place: string; cur: PCur; tz: string;
  h1: string; intro: string; local: string;
  themes: [string, string][];
  example?: { t: string; b: string };
  q: [string, string][];
};

// Illustrative examples already live on naksh369.com (not testimonials or predictions).
const EX = {
  usa: { t: 'Take the VP role or stay where you have influence?', b: 'A Vedic chart reading might explore the 10th house, associated with career, alongside the decision itself: what authority, resources, and sponsor support come with the title?' },
  london: { t: 'Step into the CEO role now or negotiate a transition?', b: 'Saturn is traditionally associated with responsibility. The reading uses that theme to ask: what would you need from the board before you’re ready to own the mandate?' },
  singapore: { t: 'Expand regionally or build a stronger base first?', b: 'A reading might use Jupiter’s traditional association with expansion to frame a practical choice: test one market with a pilot partner or invest in a full launch.' },
  australia: { t: 'Leave corporate for consulting or test it on the side?', b: 'A look at the 2nd and 10th houses, associated with resources and career, could prompt three questions: What’s your minimum runway? Who’s your first likely client? What would make the move worth it?' },
};

export const MARKETS: Market[] = [
  { slug: 'dubai', label: 'Dubai', place: 'Dubai and the UAE', cur: 'AED', tz: 'Gulf time',
    h1: 'Vedic astrology advice on decision timing for leaders in Dubai.',
    intro: 'For executives, founders and families in the Emirates who want to make a big decision with a clear head and a clear calendar.',
    local: 'Himanshou is based in Dubai, so sessions run on Gulf time.',
    themes: [['Launches and signings', 'Choosing dates for a launch, a partnership or a contract.'], ['Moves in the region', 'A new role in the Gulf, or a move to or from the UAE.'], ['Family decisions', 'Marriage, compatibility, parenting teenagers and big family moves for Indian and NRI families.'], ['Restaurants and cafés', 'Opening dates, names and when to add a branch, for owners in Dubai’s food scene.']],
    q: [['online-vedic-astrologer-dubai', 'Online Vedic astrologer in Dubai'], ['vedic-astrology-career-reading-dubai', 'Career reading in Dubai'], ['change-jobs-uae-birth-chart', 'Changing jobs in the UAE'], ['move-to-dubai-astrology', 'Moving to Dubai']] },
  { slug: 'singapore', label: 'Singapore', place: 'Singapore', cur: 'SGD', tz: 'Singapore time',
    h1: 'Vedic astrology advice on decision timing for leaders in Singapore.',
    intro: 'For regional heads, founders and families in Singapore weighing a move across Asia Pacific or a bigger role.',
    local: 'Himanshou lived and worked in Singapore for eight years, serving markets across Asia Pacific.',
    themes: [['Regional roles', 'A bigger APAC mandate, or a move to another hub.'], ['Expansion', 'When to expand a business across the region, and how fast.'], ['Family and marriage', 'Kundli matching and family decisions for Indian families in Singapore.']],
    example: EX.singapore,
    q: [['indian-astrologer-singapore-online', 'Indian astrologer in Singapore, online'], ['vedic-astrology-career-reading-singapore', 'Career reading in Singapore'], ['saturn-return-reading-singapore', 'Saturn return reading'], ['kundli-matching-singapore', 'Kundli matching in Singapore']] },
  { slug: 'australia', label: 'Australia', place: 'Sydney, Melbourne and across Australia', cur: 'AUD', tz: 'your Australian time zone',
    h1: 'Vedic astrology advice on decision timing for leaders in Australia.',
    intro: 'For senior professionals and founders in Australia deciding whether to stay, step up or step out.',
    local: 'Sessions are offered in your Australian time zone.',
    themes: [['Corporate or consulting', 'Leaving a corporate role, or testing a practice on the side first.'], ['A new venture', 'When to launch, and what to have in place before you do.'], ['Moving countries', 'A move to Australia, or back home, and how to time it.']],
    example: EX.australia,
    q: [['birth-chart-moving-abroad', 'Your birth chart and moving abroad'], ['sade-sati-career', 'Sade Sati and your career']] },
  { slug: 'london', label: 'London', place: 'London and the UK', cur: 'GBP', tz: 'UK time',
    h1: 'Vedic astrology advice on decision timing for leaders in London.',
    intro: 'For executives, founders and NRI families in the UK facing a step up, a transition or a family decision.',
    local: 'Himanshou has worked in London, and sessions are offered in UK time.',
    themes: [['The top job', 'Taking a CEO or MD role now, or negotiating a transition.'], ['Career moves', 'A move between firms, sectors or countries.'], ['NRI families', 'Marriage matching and family decisions for Indian families in the UK.']],
    example: EX.london,
    q: [['online-vedic-astrologer-london', 'Online Vedic astrologer in London'], ['career-astrology-reading-uk', 'Career reading in the UK'], ['kundli-matching-nri-uk', 'Kundli matching for NRIs in the UK']] },
  { slug: 'usa', label: 'USA', place: 'New York, the Bay Area and across the US', cur: 'USD', tz: 'your US time zone',
    h1: 'Vedic astrology advice on decision timing for leaders in the US.',
    intro: 'For VPs, founders and Indian-American families in the US who want a calm second view on a big decision.',
    local: 'Himanshou has worked in the USA, and sessions are offered in your US time zone, Eastern to Pacific.',
    themes: [['The next title', 'Taking the VP or C-level role, or staying where you have influence.'], ['Founders', 'Timing a launch, a hire or a partnership.'], ['Family decisions', 'Marriage, compatibility and big family moves.']],
    example: EX.usa,
    q: [['birth-chart-moving-abroad', 'Your birth chart and moving abroad'], ['sade-sati-career', 'Sade Sati and your career']] },
];
export const marketBySlug = (s: string) => MARKETS.find(m => m.slug === s);
export const EXAMPLES = [EX.usa, EX.london, EX.singapore, EX.australia].map((e, i) => ({ ...e, where: ['USA', 'UK', 'Singapore', 'Australia'][i] }));

export const PROOF: { q: string; who: string; r: string }[] = [
  { q: 'I recently received this reading and found it to be deeply insightful and thoughtfully structured. … I particularly appreciated the timelines and actionable guidance, which made the reading not just informative but genuinely useful.', who: 'Senior lawyer, Mumbai', r: 'Rated 9/10' },
  { q: 'Thank you very very much. I truly appreciate the effort, time and energy that you have spent, for me. Very very few people will do this.', who: 'Technology director, Bangalore', r: 'Rated 9/10' },
];

export const ABOUT: string[] = [
  'Ten years building services businesses for global technology companies, leading major transformation deals for large banks',
  'President’s Club twice, and a Director who led a team of 30',
  'Founder of Annvika Process Outsourcing Private Limited, which he grew from zero to 500 people in 18 months, with ₹1 crore in revenue',
  'Worked in London, Singapore, the USA and India, including eight years in Singapore serving Asia Pacific',
  'Second-year Jyotirvid student at Jyotisha Bharati, Bharatiya Vidya Bhavan, Mumbai',
  'AI for Future Leaders at the Indian School of Business; guest talks on AI at WeSchool, NMIMS and Somaiya',
  'AI automation expert, and a student of Future Agents',
];

export const STEPS: [string, string][] = [
  ['Free 20-minute fit call', 'You tell us the decision in front of you. We tell you honestly whether an engagement would help, and which one.'],
  ['Intake', 'Once you decide to go ahead, you share your birth details and the context of the decision, and we confirm the fee and dates in writing.'],
  ['Sessions', 'Online video sessions in your time zone. The chart frames the question; the conversation is about your real options.'],
  ['Written decision note', 'Options, trade-offs and the timing windows to watch, in plain business language you can act on and come back to.'],
];

export const BOUNDS: string[] = [
  'Guidance for reflection, not predictions. No outcome is guaranteed.',
  'Not legal, financial, medical or investment advice. For those, speak to a qualified professional.',
  'Not counselling or therapy. If a teenager’s health, safety or wellbeing is at risk, please speak to a qualified counsellor or doctor first.',
  'We never predict death or lifespan, shares or the stock market, gambling, elections or anything to do with drugs.',
  'Your decisions remain your own.',
];

export const WA_NUMBER = '918355904017';

export const FAQ = (cur: PCur): [string, string][] => [
  ['What is NAKSH369 Private Advisory?', 'One-to-one guidance from Himanshou Mehtta, Life & Growth Strategist, for the defining decisions of senior professionals, sales leaders, CXOs and founders across borders. He brings a decade of building services businesses for global technology companies and leading major transformation deals for large banks, President’s Club twice, and a company of his own grown from zero to 500 people in 18 months. Vedic astrology and numerology add a timing lens. It is guidance for reflection and does not predict outcomes.'],
  ['Who does Himanshou work with?', 'Senior professionals, sales leaders, CXOs and founders facing a defining decision: a career move or a move abroad, a launch or an expansion, a big pitch or partnership, or how to grow while keeping your well-being and happiness at work. He has worked in London, Singapore, the USA and India, and runs NAKSH369 from Dubai.'],
  ['Will he do the work for me?', 'No, and that is by design. He strategises and hand-holds. You lead the change. He sets out the plan, the timing and the next steps with you, then stays beside you while you and your team carry them out.'],
  ['What happens on the free 20-minute fit call?', `The call is free (valued at ${price('dr', cur)}). You talk through the decision in front of you, Himanshou checks honestly whether NAKSH369 is the right fit, and you leave with a clear next step, with no obligation. He keeps these calls for people ready to act on a decision in the next 90 days.`],
  ['Can you help with parenting a teenager?', 'Yes, as part of a family reading. Himanshou reads the parent’s and the teenager’s charts for temperament, the current periods each is in and the timing of choices like a school change or a move, and suggests practical ways to talk. It is not counselling or therapy: if a teenager’s health, safety or wellbeing is at risk, please speak to a qualified counsellor or doctor first.'],
  ['I am starting a small business, or mine is going through a hard stretch. Can you help?', 'Yes. Himanshou has been there himself: he built his own business from zero to 500 people. He reads the founder’s chart and numerology for the timing of the launch, the name and the next big moves, and sets out your options in plain business terms. It does not replace an accountant, lawyer or banker, and no result is guaranteed.'],
  ['Is Himanshou an astrologer, a mentor or a coach?', 'He brings three things in one person: a proven business strategist, a calm lens from Vedic astrology and hands-on know-how in technology and AI. He is a student of Vedic astrology, in his second year as a Jyotirvid student at Jyotisha Bharati, Bharatiya Vidya Bhavan, Mumbai. Sessions are not coaching, therapy, medical or financial advice. Himanshou is not a doctor, and a reading never replaces one.'],
  ['Do I need to believe in astrology?', 'No. The chart frames the conversation, and the written decision note is in plain business language, so it is useful either way.'],
  ['How do sessions work across time zones?', 'Sessions are online video calls, and times are offered in your own time zone, whether you are in Dubai, Singapore, Australia, the UK or the US.'],
  ['Which languages can I use?', 'English or Hindi, or Arabic, Spanish, French or German with translation support.'],
  ['How much does it cost, and how do I pay?', `The first step, a 20-minute fit call, is free (valued at ${price('dr', cur)}), and the Growth Blueprint, a 90-day programme, is ${price('lt', cur)}. After the fit call we confirm the fee, the scope and how to pay in writing, before anything is booked.`],
  ['What will you never do?', 'We never predict death or lifespan, shares or the stock market, gambling, elections or anything to do with drugs, and a session is not legal, financial, medical or investment advice.'],
  ['Is my information private?', 'We use your details only to prepare your sessions and to contact you about them. We never sell or share them, and we delete them when you ask.'],
  ['Can I get a shorter reading instead?', `Yes. NAKSH369 readings start at ${PRICES[cur as keyof typeof PRICES]?.ask ?? PRICES.USD.ask}, and the birth chart is free.`],
];


// "Purpose driven formula" (his words, 21 Dec 2026) for key Dubai business segments.
// Describes the kinds of decisions we help with. Not client results or predictions.
export const FORMULA: [string, string][] = [
  ['Purpose', 'Why the business exists and who it serves, so every timing question starts from what you are building, not from a date on its own.'],
  ['Name and timing', 'A numerology check of the business, brand or project name against the founder’s birth numbers, and the chart’s timing windows for the moves ahead.'],
  ['Action', 'A written plan in plain business language: the dates to aim for, the steps before each one and what you would watch.'],
];
export const SEGMENTS: { name: string; decisions: string[]; how: string; start: string }[] = [
  { name: 'Diamond and jewellery merchants', decisions: ['Dates for a collection launch or a new showroom', 'A name check for a new brand or collection', 'Timing for a new partnership or a move into a new market'], how: 'He reads the founder’s chart for launch windows and checks the collection or brand name with numerology.', start: 'Venture Timing Blueprint' },
  { name: 'Real estate developers', decisions: ['Dates for a project launch, groundbreaking or handover', 'A name check for a project, tower or community', 'Timing for a joint venture or a new partner'], how: 'He maps the year’s timing windows across your project calendar and checks project names before they go to print.', start: 'Founder Annual Advisory' },
  { name: 'Salons and beauty studios', decisions: ['An opening date for a salon or a new branch', 'A name check for the brand', 'When to expand, and what to have in place before you do'], how: 'He gives you an opening window and a name check, then a written plan for the weeks before you open.', start: 'Free fit call' },
  { name: 'Fitness trainers and studios', decisions: ['When to move from freelance training to your own studio', 'A launch date for a studio or a new programme', 'A name check for your brand'], how: 'He reads your chart for the right time to make the move, and checks your brand name before you build on it.', start: 'Free fit call' },
  { name: 'Restaurant and café owners', decisions: ['An opening or relaunch date for a restaurant, café or cloud kitchen', 'A name check for the restaurant, a new concept or a second brand', 'When to open a second branch, change the concept or bring in a partner'], how: 'He reads the owner’s chart for opening and expansion windows, checks names with numerology, and gives you a written plan you can share with your partners and team.', start: 'Free fit call' },
];
export const FORMULA_LIMIT = 'We do not predict prices, sales, property values or investment returns, and a session is not financial, legal or health advice.';
