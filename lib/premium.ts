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
  // tb: Founder Annual Advisory monthly fee (the Timing Blueprint offer was retired on 24 Dec 2026)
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
  { id: 'dr', step: 'Start here', name: 'Free 20-Minute Fit Call', who: 'Your decision or goal, and whether the Growth Blueprint fits.', gets: ['One 20-minute video call', 'A clear answer on whether the programme fits, and your next step', 'No cost and no obligation'], unit: 'one call' },
  { id: 'lt', step: 'The programme', name: 'Growth Blueprint (90 days)', who: 'For founders whose every big deal still depends on them.', gets: ['Week 1: your Growth Map, with the decision in front of you, the best launch window, one fix to your sales funnel and one task to automate', '12 weekly one-to-one video sessions on the five-step MOMENT method', 'A written action note after every session, and WhatsApp check-ins between sessions', 'Reviews at day 30 and day 90, so the plan is checked against results', 'Vedic timing as an optional lens, never a prediction'], unit: '90 days', note: 'After your fit call we send a written scope and payment details.' },
  { id: 'fa', step: 'By invitation', name: 'Founder Annual Advisory', who: 'For founders who have completed the Growth Blueprint and want a standing sounding board.', gets: ['A 60-minute call every month', 'Dates for launches, signings and big announcements', 'Name checks for new ventures, priority WhatsApp'], unit: 'a year', note: 'monthly' },
];
export const COUPLES = { id: 'cf' as OfferId, name: 'Couples and family', text: 'Marriage, compatibility and family questions are read through Personal Readings, including compatibility readings.' };

export type Market = {
  slug: 'dubai' | 'singapore' | 'australia' | 'london' | 'usa';
  label: string; place: string; cur: PCur; tz: string;
  h1: string; intro: string; local: string;
  themes: [string, string][];
  example?: { t: string; b: string };
  q: [string, string][];
  /** Founder section (27 Dec 2026): decisions founders there bring, session hours in their time, and local questions. */
  founder: { decisions: string[]; hours: string; faq: [string, string][] };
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
    h1: 'Growth strategy and decision timing for founders and leaders in Dubai.',
    intro: 'For executives, founders and families in the Emirates who want to make a big decision with a clear head and a clear calendar.',
    local: 'Himanshou is based in Dubai, so sessions run on Gulf time.',
    themes: [['Launches and signings', 'Choosing dates for a launch, a partnership or a contract.'], ['Moves in the region', 'A new role in the Gulf, or a move to or from the UAE.'], ['Family decisions', 'Marriage, compatibility, parenting teenagers and big family moves for Indian and NRI families.'], ['Restaurants and cafés', 'Opening dates, names and when to add a branch, for owners in Dubai’s food scene.']],
    q: [['founder-only-closer-dubai', 'When every big deal still depends on you'], ['online-vedic-astrologer-dubai', 'Online Vedic astrologer in Dubai'], ['vedic-astrology-career-reading-dubai', 'Career reading in Dubai'], ['change-jobs-uae-birth-chart', 'Changing jobs in the UAE'], ['move-to-dubai-astrology', 'Moving to Dubai']],
    founder: { decisions: ['Handing big deals to a sales team without losing them', 'Expanding into Saudi Arabia or the wider Gulf', 'Hiring a first sales head', 'Using AI in sales and follow-up', 'Passing the business to the next generation'], hours: 'Sessions run on Gulf time, between 7 am and 9 pm.', faq: [['Do I need to believe in astrology?', 'No. The Growth Blueprint is a business method first. Vedic timing is an optional lens, and every decision stays yours.'], ['How do I start?', 'Book a free 20-minute fit call. If the programme fits, you get a written scope and payment details before anything is booked.']] },
  },
  { slug: 'singapore', label: 'Singapore', place: 'Singapore', cur: 'SGD', tz: 'Singapore time',
    h1: 'Growth strategy and decision timing for founders and leaders in Singapore.',
    intro: 'For regional heads, founders and families in Singapore weighing a move across Asia Pacific or a bigger role.',
    local: 'Himanshou lived and worked in Singapore for eight years, serving markets across Asia Pacific.',
    themes: [['Regional roles', 'A bigger APAC mandate, or a move to another hub.'], ['Expansion', 'When to expand a business across the region, and how fast.'], ['Family and marriage', 'Kundli matching and family decisions for Indian families in Singapore.']],
    example: EX.singapore,
    q: [['leave-regional-role-start-business-singapore', 'Leaving a regional role to start your own business'], ['indian-astrologer-singapore-online', 'Indian astrologer in Singapore, online'], ['vedic-astrology-career-reading-singapore', 'Career reading in Singapore'], ['saturn-return-reading-singapore', 'Saturn return reading'], ['kundli-matching-singapore', 'Kundli matching in Singapore']],
    founder: { decisions: ['Moving from a regional role to your own venture', 'Expanding across Asia Pacific, one market at a time', 'Building a sales team that sells without you', 'Using AI in sales and follow-up'], hours: 'Sessions run between 11 am and 2 pm or after 7 pm Singapore time.', faq: [['Is the programme only for people in Dubai?', 'No. Sessions are online, on Singapore time, and fees are in Singapore dollars.'], ['How do I start?', 'Book a free 20-minute fit call. If the programme fits, you get a written scope and payment details before anything is booked.']] },
  },
  { slug: 'australia', label: 'Australia', place: 'Sydney, Melbourne and across Australia', cur: 'AUD', tz: 'your Australian time zone',
    h1: 'Growth strategy and decision timing for founders and leaders in Australia.',
    intro: 'For senior professionals and founders in Australia deciding whether to stay, step up or step out.',
    local: 'Sessions are offered in your Australian time zone.',
    themes: [['Corporate or consulting', 'Leaving a corporate role, or testing a practice on the side first.'], ['A new venture', 'When to launch, and what to have in place before you do.'], ['Moving countries', 'A move to Australia, or back home, and how to time it.']],
    example: EX.australia,
    q: [['plan-expansion-india-asia-australia', 'Planning expansion into India or Asia'], ['birth-chart-moving-abroad', 'Your birth chart and moving abroad'], ['sade-sati-career', 'Sade Sati and your career']],
    founder: { decisions: ['Expanding into India or Asia', 'Leaving a corporate role to build a practice', 'Making sales repeatable before you hire', 'Using AI in sales and follow-up'], hours: 'Sessions run in the afternoon in Sydney and Melbourne, which is the morning in Dubai.', faq: [['Can sessions fit an Australian working day?', 'Yes. Most run between 2 pm and 4 pm in Sydney and Melbourne, and fees are in Australian dollars.'], ['How do I start?', 'Book a free 20-minute fit call. If the programme fits, you get a written scope and payment details before anything is booked.']] },
  },
  { slug: 'london', label: 'London', place: 'London and the UK', cur: 'GBP', tz: 'UK time',
    h1: 'Growth strategy and decision timing for founders and leaders in the UK.',
    intro: 'For executives, founders and NRI families in the UK facing a step up, a transition or a family decision.',
    local: 'Himanshou has worked in London, and sessions are offered in UK time.',
    themes: [['The top job', 'Taking a CEO or MD role now, or negotiating a transition.'], ['Career moves', 'A move between firms, sectors or countries.'], ['NRI families', 'Marriage matching and family decisions for Indian families in the UK.']],
    example: EX.london,
    q: [['family-business-growth-uk', 'Growing or handing over a family business in the UK'], ['online-vedic-astrologer-london', 'Online Vedic astrologer in London'], ['career-astrology-reading-uk', 'Career reading in the UK'], ['kundli-matching-nri-uk', 'Kundli matching for NRIs in the UK']],
    founder: { decisions: ['Handing over or growing a family business', 'Planning the year ahead before the new tax year in April', 'Building a sales team that sells without you', 'Using AI in sales and follow-up'], hours: 'Sessions run between 9 am and 5 pm UK time.', faq: [['Can sessions fit a UK working day?', 'Yes. Sessions run in UK working hours, and fees are in pounds.'], ['How do I start?', 'Book a free 20-minute fit call. If the programme fits, you get a written scope and payment details before anything is booked.']] },
  },
  { slug: 'usa', label: 'USA', place: 'New York, the Bay Area and across the US', cur: 'USD', tz: 'your US time zone',
    h1: 'Growth strategy and decision timing for founders and leaders in the US.',
    intro: 'For VPs, founders and Indian-American families in the US who want a calm second view on a big decision.',
    local: 'Himanshou has worked in the USA, and sessions are offered in your US time zone, Eastern to Pacific.',
    themes: [['The next title', 'Taking the VP or C-level role, or staying where you have influence.'], ['Founders', 'Timing a launch, a hire or a partnership.'], ['Family decisions', 'Marriage, compatibility and big family moves.']],
    example: EX.usa,
    q: [['founder-led-sales-new-york', 'Scaling sales beyond the founder in New York'], ['birth-chart-moving-abroad', 'Your birth chart and moving abroad'], ['sade-sati-career', 'Sade Sati and your career']],
    founder: { decisions: ['Scaling sales beyond the founder', 'Hiring a first sales leader', 'Going from VP to founder', 'Using AI in sales and follow-up'], hours: 'Sessions run in the New York morning, between 9 am and 1 pm Eastern time.', faq: [['Can sessions fit a US working day?', 'Yes. Most run in the Eastern morning, and fees are in US dollars.'], ['How do I start?', 'Book a free 20-minute fit call. If the programme fits, you get a written scope and payment details before anything is booked.']] },
  },
];
/** Regional hreflang for the five country pages (27 Dec 2026). Each page lists all five and itself; the homepage is the default. */
export const REGION_ALTERNATES: Record<string, string> = {
  'en-AE': '/dubai', 'en-GB': '/london', 'en-US': '/usa', 'en-SG': '/singapore', 'en-AU': '/australia', 'x-default': '/',
};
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

// Illustrative monthly time value of AI automation for the example firms on /ai-automation, by local wage floor.
const AI_VALUE = { AED: 'AED 2,600 to 4,280 in Dubai', SGD: 'S$1,040 to 1,710 in Singapore', AUD: 'A$1,720 to 2,830 in Sydney or Melbourne', GBP: '£1,000 to 1,650 in London', USD: 'US$1,870 to 3,070 in New York' };

export const FAQ = (cur: PCur): [string, string][] => [
  ['Who is NAKSH369 for?', 'Founders, sales leaders, CXOs and senior professionals who face a defining decision and don’t want to make it alone. We start with one group: founders whose business can’t grow because every major deal still depends on them. Himanshou also helps with career moves, reinvention after 40 and big personal decisions.'],
  ['What problem do you solve?', 'Professionals and founders face their biggest decisions alone, with plenty of advice but no one who understands both their business and their timing. NAKSH369 gives you a clear method, the right timing and someone beside you until the decision is made.'],
  ['Who is Himanshou Mehtta, and why trust him with a big decision?', 'Himanshou is a Life & Growth Strategist. He spent a decade building services businesses for global technology companies and leading major transformation deals for large banks, earned President’s Club twice and led a 30-person team as a Director. As a founder, he grew his own company from zero to 500 people in 18 months. He builds AI automation himself, and he is a student of Vedic astrology in his second year of formal study.'],
  ['How is this different from an astrologer, a coach or a consultant?', 'A coach brings mindset and accountability, but few have closed a big deal or built a team. An astrologer reads timing, but rarely understands the business behind the question. A consultant brings strategy, but ignores timing and your well-being. Himanshou brings all three, adds hands-on AI know-how, and works through his own MOMENT Method, so you leave with a decision and a plan, not just a reading.'],
  ['What is the MOMENT Method?', 'Himanshou’s five-step way to turn a decision into action: (1) Define the real decision and what is at stake. (2) Separate the evidence, the assumptions and the emotions. (3) Compare your options and their trade-offs. (4) Choose one practical next action, with a deadline. (5) Revisit the decision after 30 and 90 days, and learn from the result.'],
  ['What is the Growth Blueprint, and what does it cost?', `The Growth Blueprint is a 90-day programme for founders, focused on complex deals, sales leadership, AI and execution. It includes 12 weekly one-to-one sessions and costs ${price("lt", cur)}. The scope and fee are confirmed in writing after the free fit call, before anything is booked.`],
  ['Do you help businesses with AI automation?', 'Yes. AI automation is planned inside the Growth Blueprint, for businesses with recurring work and real staff costs: property management and real estate, IT services and consulting, recruitment and staffing, and salons, gyms and restaurants with three or more locations. The aim is less admin, faster replies to customers, better sales conversion and more time for the founder. Use cases by industry are at naksh369.com/ai-automation.'],
  ['What return can AI automation give, and is it guaranteed?', `For the example firms on our AI automation page, the estimate is roughly 65 to 107 hours a month, worth about ${AI_VALUE[cur as keyof typeof AI_VALUE] ?? AI_VALUE.AED} a month at conservative local wage rates. These are illustrations, not promises. We measure one week of your real workload, pilot for two weeks and compare, so you see your own numbers.`],
  ['Will Himanshou do the work for me?', 'No, and that is by design. He strategises and hand-holds. You lead the change. He sets out the plan, the timing and the next steps with you, then stays beside you while you and your team carry them out. AI automation is the exception: he builds those workflows himself, or works alongside your developers.'],
  ['What will I leave with?', 'A decision, a plan with dates and someone holding you to it. Each engagement starts with a short written note for your situation. For a founder, that’s a Growth Map: the best launch window, one fix to your sales funnel and one task to automate.'],
  ['What role does Vedic astrology play? Do I need to believe in it?', 'Vedic astrology is an optional lens on timing: it adds when to act to the question of what to do. It is guidance for reflection, never a prediction, and no outcome is guaranteed. You don’t need to believe in it, because the plan is written in plain business language and is useful either way.'],
  ['What is the Life Map Reading?', `A personal reading for clarity on where you are and what this period of life favours: a 9-page personal report with your Activation Stack, on WhatsApp within 24 hours, for ${PRICES[cur as keyof typeof PRICES]?.bp ?? PRICES.USD.bp}. It suits people who want clarity first, before any bigger programme.`],
  ['How do I start?', `Book a free 20-minute fit call, at no cost. You talk through the decision in front of you, Himanshou checks honestly whether NAKSH369 is the right fit, and you leave with a clear next step, with no obligation. He keeps these calls for people ready to act within 90 days. If it isn’t the right time, the free MOMENT Discovery gives you three actions for this week.`],
  ['Is my information private?', 'Yes. Your decisions and your details stay confidential. We use them only to prepare your sessions and contact you about them, we never sell or share them, and we delete them when you ask.'],
  ['I live outside India. How do sessions, time zones and languages work?', 'Every session is an online video call at a time that suits your time zone, wherever you are. Sessions are in English or Hindi, with translation support for Arabic, Spanish, French and German. NAKSH369 is run from Dubai.'],
  ['How do I pay?', 'Prices show in your currency. Today you can pay by the UAE QR code to Mehtta Nova FZCO in Dubai, or by UPI in India. Card payment for other countries is not open yet, so if neither works for you, message us on WhatsApp before you book.'],
  ['What will you never do?', 'We never predict death or lifespan, shares or the stock market, gambling, elections or anything to do with drugs. A session is not legal, financial, medical or investment advice, and Himanshou is not a doctor, therapist or financial adviser.'],
];


// "Purpose driven formula" (his words, 21 Dec 2026) for key Dubai business segments.
// Describes the kinds of decisions we help with. Not client results or predictions.
export const FORMULA: [string, string][] = [
  ['Purpose', 'Why the business exists and who it serves, so every timing question starts from what you are building, not from a date on its own.'],
  ['Name and timing', 'A numerology check of the business, brand or project name against the founder’s birth numbers, and the chart’s timing windows for the moves ahead.'],
  ['Action', 'A written plan in plain business language: the dates to aim for, the steps before each one and what you would watch.'],
];
export const SEGMENTS: { name: string; decisions: string[]; how: string; start: string }[] = [
  { name: 'Diamond and jewellery merchants', decisions: ['Dates for a collection launch or a new showroom', 'A name check for a new brand or collection', 'Timing for a new partnership or a move into a new market'], how: 'He reads the founder’s chart for launch windows and checks the collection or brand name with numerology.', start: 'free fit call' },
  { name: 'Real estate developers', decisions: ['Dates for a project launch, groundbreaking or handover', 'A name check for a project, tower or community', 'Timing for a joint venture or a new partner'], how: 'He maps the year’s timing windows across your project calendar and checks project names before they go to print.', start: 'free fit call' },
  { name: 'Salons and beauty studios', decisions: ['An opening date for a salon or a new branch', 'A name check for the brand', 'When to expand, and what to have in place before you do'], how: 'He gives you an opening window and a name check, then a written plan for the weeks before you open.', start: 'free fit call' },
  { name: 'Fitness trainers and studios', decisions: ['When to move from freelance training to your own studio', 'A launch date for a studio or a new programme', 'A name check for your brand'], how: 'He reads your chart for the right time to make the move, and checks your brand name before you build on it.', start: 'free fit call' },
  { name: 'Restaurant and café owners', decisions: ['An opening or relaunch date for a restaurant, café or cloud kitchen', 'A name check for the restaurant, a new concept or a second brand', 'When to open a second branch, change the concept or bring in a partner'], how: 'He reads the owner’s chart for opening and expansion windows, checks names with numerology, and gives you a written plan you can share with your partners and team.', start: 'free fit call' },
];
export const FORMULA_LIMIT = 'We do not predict prices, sales, property values or investment returns, and a session is not financial, legal or health advice.';
