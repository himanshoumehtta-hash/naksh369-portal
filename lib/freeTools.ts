// NAKSH369 free self-check tools (draft for Himanshou's review, 29 Dec 2026).
// Three short self-checks that give a useful result first and then invite the visitor to the MOMENT Discovery and the free fit call.
// Each statement is rated 1 to 5; each area's score is the average x 20. Scored in the browser; the saving service scores again.
// Wording follows the NAKSH369 communication standard: positive, practical and honest, no guarantees and no fear.
// Keep TOOL_AREAS in supabase-drafts/tool-lead.ts in step with the areas and question order here.

export type ToolId = 'business_growth' | 'career_scorecard' | 'ai_sales_readiness';
export interface ToolArea { key: string; name: string; strength: string; focus: string; action: string }
export interface ToolDef {
  id: ToolId; slug: string; title: string; kicker: string; intro: string; who: string;
  areas: ToolArea[];
  questions: { area: string; text: string }[];
  resultLead: string; // how the lowest area is described in the result
  extra?: string; // a short closing note in the full result
}

export const SCALE = [
  { v: 1, t: 'Not at all' }, { v: 2, t: 'A little' }, { v: 3, t: 'Sometimes' }, { v: 4, t: 'Mostly' }, { v: 5, t: 'Fully' },
];

export const TOOLS: Record<ToolId, ToolDef> = {
  business_growth: {
    id: 'business_growth', slug: 'business-growth-diagnostic', kicker: 'FREE · 3 MINUTES',
    title: 'Business Growth Diagnostic',
    intro: 'Ten quick statements show whether your biggest growth obstacle right now is lead generation, conversion, positioning, productivity or execution, with three practical actions for this month.',
    who: 'For founders and business owners.',
    resultLead: 'The area to work on first',
    areas: [
      { key: 'leads', name: 'Lead generation', strength: 'People who could buy from you find you regularly.', focus: 'A steady, repeatable flow of the right enquiries.', action: 'Pick one channel where your best clients already spend time, and show up there twice a week for the next month.' },
      { key: 'conversion', name: 'Conversion', strength: 'Good conversations turn into paying clients.', focus: 'Turning more of your good conversations into clients.', action: 'Write down the three questions every good prospect asks, and prepare a clear, honest answer for each before your next call.' },
      { key: 'positioning', name: 'Positioning', strength: 'Clients understand quickly why you, and why now.', focus: 'Saying clearly who you help, with what, and why you.', action: 'Write one sentence: who you help, the result they want and why you are the right person. Test it on three clients.' },
      { key: 'productivity', name: 'Productivity', strength: 'Your time goes to the work that grows the business.', focus: 'Freeing your time for the work only you can do.', action: 'List what you did last week, and move one task you should not be doing to a person, a template or a tool.' },
      { key: 'execution', name: 'Execution', strength: 'Plans turn into finished work, week after week.', focus: 'Turning plans into finished work every week.', action: 'Choose one growth goal for the next 30 days, block two fixed slots a week for it and review progress every Friday.' },
    ],
    questions: [
      { area: 'leads', text: 'I get new enquiries from the right kind of client every month.' },
      { area: 'leads', text: 'I know which one or two channels bring me my best clients.' },
      { area: 'conversion', text: 'Most of my good sales conversations end in a clear yes or no.' },
      { area: 'conversion', text: 'I follow up every proposal within a week, in a way I can repeat.' },
      { area: 'positioning', text: 'I can explain in one sentence who I help and why they choose me.' },
      { area: 'positioning', text: 'My prices reflect the value I deliver, and I rarely have to discount.' },
      { area: 'productivity', text: 'Most of my week goes to work that only I can do.' },
      { area: 'productivity', text: 'Repeated tasks run on templates, people or simple tools rather than on me.' },
      { area: 'execution', text: 'I set clear goals for each quarter and review them every week.' },
      { area: 'execution', text: 'When I plan something, it usually gets finished on time.' },
    ],
    extra: 'Every business has a next constraint. Working on one area at a time is often the quickest way to steady growth.',
  },
  career_scorecard: {
    id: 'career_scorecard', slug: 'career-growth-scorecard', kicker: 'FREE · 3 MINUTES',
    title: 'Career Growth Scorecard',
    intro: 'Ten quick statements show how ready you are for your next career step across clarity, skills, visibility, network and readiness, with three practical actions for this month.',
    who: 'For ambitious professionals and leaders.',
    resultLead: 'The area to build first',
    areas: [
      { key: 'clarity', name: 'Clarity', strength: 'You know the role and the direction you want next.', focus: 'Knowing exactly what your next role or step is.', action: 'Write the title, industry and city of your next role in one line, and what it gives you that your current role does not.' },
      { key: 'skills', name: 'Skills', strength: 'Your skills match the level you are aiming for.', focus: 'Closing the one skill gap between you and the next level.', action: 'Compare three job posts for your next role, list the skill you are missing most, and give it 30 minutes a day for two weeks.' },
      { key: 'visibility', name: 'Visibility', strength: 'The right people know your work and your results.', focus: 'Making your results visible to the people who decide.', action: 'Share one result you are proud of, with numbers, with your manager or on LinkedIn this week.' },
      { key: 'network', name: 'Network', strength: 'You have people who open doors and give honest advice.', focus: 'Building relationships with people a step ahead of you.', action: 'Reach out to two people already in the role you want, and ask each for 15 minutes of advice.' },
      { key: 'readiness', name: 'Readiness', strength: 'You are prepared to move when the right opening comes.', focus: 'Being ready to act when the right opening comes.', action: 'Update your CV and LinkedIn headline for your next role, and prepare three short stories of your best results.' },
    ],
    questions: [
      { area: 'clarity', text: 'I know which role I want next and roughly when.' },
      { area: 'clarity', text: 'I know what matters most to me in my next step: money, growth, place or balance.' },
      { area: 'skills', text: 'I have the skills the next level asks for.' },
      { area: 'skills', text: 'I spend time every month learning something that moves my career forward.' },
      { area: 'visibility', text: 'Decision-makers above me know my results.' },
      { area: 'visibility', text: 'My LinkedIn profile shows the value I bring today.' },
      { area: 'network', text: 'I have at least two people I can ask for honest career advice.' },
      { area: 'network', text: 'I have spoken to someone in my target role in the last three months.' },
      { area: 'readiness', text: 'My CV is up to date for the role I want next.' },
      { area: 'readiness', text: 'If the right offer came this month, I would be ready to decide.' },
    ],
    extra: 'Career growth usually comes from a few steady steps rather than one big leap. Pick one action and start this week.',
  },
  ai_sales_readiness: {
    id: 'ai_sales_readiness', slug: 'ai-sales-readiness-test', kicker: 'FREE · 3 MINUTES',
    title: 'AI Sales Readiness Test',
    intro: 'Ten quick statements show where AI could help your sales and marketing first, across your data, process, content, follow-up and safe use, with three practical actions for this month.',
    who: 'For founders and sales leaders.',
    resultLead: 'Where to start',
    areas: [
      { key: 'data', name: 'Customer data', strength: 'Your leads and clients live in one place you trust.', focus: 'Keeping every lead and client in one clean place.', action: 'Put every lead from the last 90 days into one sheet or free CRM, with source, stage and next step.' },
      { key: 'process', name: 'Sales process', strength: 'Your sales steps are clear enough to support with AI.', focus: 'Writing down your sales steps so AI has something to support.', action: 'Write your sales steps from first contact to payment on one page, and mark the one step that takes the most time.' },
      { key: 'content', name: 'Content and outreach', strength: 'You already create content and outreach regularly.', focus: 'Producing useful content and outreach on a steady rhythm.', action: 'Use a free AI assistant to draft one useful post a week from questions your clients actually ask, and edit it in your own words.' },
      { key: 'followup', name: 'Follow-up and automation', strength: 'Follow-ups happen on time without you chasing them.', focus: 'Making sure no lead waits too long for a reply.', action: 'Set one automatic reminder or email for every new lead, so nobody waits more than a day for a reply.' },
      { key: 'safety', name: 'Safe use of AI', strength: 'You use AI with clear rules on data and checks.', focus: 'Using AI with clear rules, so client data stays safe.', action: 'Write three rules for your team: no client passwords or card details in AI tools, a person checks every message before it goes, and only approved tools are used.' },
    ],
    questions: [
      { area: 'data', text: 'Every lead I get is recorded in one place.' },
      { area: 'data', text: 'I can see where my best clients came from.' },
      { area: 'process', text: 'My sales steps are written down, from first contact to payment.' },
      { area: 'process', text: 'I know which step in my sales takes the most time.' },
      { area: 'content', text: 'I publish useful content or outreach every week.' },
      { area: 'content', text: 'I reuse my best answers to client questions in posts, emails or proposals.' },
      { area: 'followup', text: 'Every new lead gets a reply within a day.' },
      { area: 'followup', text: 'Follow-up reminders happen automatically, not from memory.' },
      { area: 'safety', text: 'I have clear rules about what client data can and cannot go into AI tools.' },
      { area: 'safety', text: 'A person checks AI-written messages before they reach a client.' },
    ],
    extra: 'Good security habits come first: use well-known tools, keep client data out of public AI tools, and turn on two-step sign-in for every account.',
  },
};

export const TOOL_LIST: ToolId[] = ['business_growth', 'career_scorecard', 'ai_sales_readiness'];

export function band(score: number) {
  if (score <= 40) return 'Priority to explore';
  if (score <= 60) return 'Developing';
  return 'Relative strength';
}

/** Area scores (0 to 100) in area order, from answers 1 to 5 in question order. */
export function scoreTool(def: ToolDef, answers: number[]): number[] {
  return def.areas.map(a => {
    const vals = def.questions.map((q, i) => (q.area === a.key ? answers[i] : 0)).filter(v => v > 0);
    return vals.length ? Math.round((vals.reduce((s, v) => s + v, 0) / vals.length) * 20) : 0;
  });
}
