// Dubai industry landing pages under /ai-automation/<slug>. Content is original and written for
// founders searching for AI automation in their industry in Dubai. Figures are illustrative
// estimates from lib/automation.ts at AED 40 an hour, never client results.

export type DubaiPage = {
  slug: string;
  industryId: string; // matches AUTOMATION_INDUSTRIES id
  title: string; // <title>
  h1: string;
  description: string;
  short: string; // link text
  intro: string;
  localContext: string[];
  firstWorkflow: { name: string; steps: string[]; why: string };
  faq: [string, string][];
};

export const DUBAI_PAGES: DubaiPage[] = [
  {
    slug: 'real-estate-dubai',
    industryId: 'property',
    title: 'AI Automation for Real Estate and Property Management in Dubai | NAKSH369®',
    h1: 'AI automation for real estate and property management in Dubai',
    description: 'How Dubai brokerages and property managers use AI automation to reply to every portal and WhatsApp enquiry fast, book viewings, take maintenance requests and chase renewals, with an honest, illustrative ROI. Free 20-minute fit call.',
    short: 'Real estate and property management, Dubai',
    intro: 'In Dubai, a property enquiry that waits too long can easily go to the next agent. Brokerages and property managers get leads from portals, their website, Instagram and WhatsApp, in several languages and at all hours, while the same team also handles viewings, tenants, maintenance and renewals. AI automation takes the repetitive first steps off your team, so every enquiry gets a fast, correct first reply and your agents spend their day with buyers, tenants and owners.',
    localContext: [
      'Enquiries arrive from property portals, your website and WhatsApp, often outside office hours and in English, Arabic, Hindi and other languages. A first reply can go out in the enquirer’s language within minutes.',
      'Your listing data, tenancy records and contracts stay in your own CRM or property system, which remains the record. The assistant reads what it needs and never edits a contract.',
      'Renewals, tenancy registration paperwork and service-charge questions follow a calendar, so reminders and document checklists can be prepared ahead of each date for your team to send.',
      'Under the UAE’s data protection law, marketing messages need the person’s consent, so follow-ups go only to people who asked to hear from you, and every opt-out is honoured.',
    ],
    firstWorkflow: {
      name: 'First reply and qualifying for every new enquiry',
      steps: ['A lead arrives from a portal, your website or WhatsApp', 'The assistant replies in the enquirer’s language and asks budget, area, timing and whether they want to buy or rent', 'Qualified leads are booked into a viewing slot from your agents’ calendars, and the agent gets a short brief'],
      why: 'It is the biggest time sink in the example firm (about 27 hours a month) and the one that wins or loses deals, so it shows a result fastest.',
    },
    faq: [
      ['Can AI reply to property portal and WhatsApp leads in Dubai?', 'Yes. An assistant can send a first reply within minutes, in the enquirer’s language, ask a few qualifying questions and offer viewing slots from your agents’ calendars. Your agents take over every serious conversation, and anything about price negotiation or contracts always goes to a person.'],
      ['How much time could a Dubai property firm save with AI automation?', 'For an example firm managing a few hundred units, about 74 hours a month across five workflows, worth about AED 2,950 a month at AED 40 an hour before tools. That is an illustration, not a promise: we measure your real workload for a week before anything is built.'],
      ['Will it work with my CRM or property management system?', 'Usually, yes. Automations connect to the systems you already use through their official access, and your system stays the record of truth. If a system has no safe way to connect, we tell you on the fit call.'],
      ['Does the assistant handle tenant documents or payments?', 'No. Tenant ID documents never pass through it, it never changes bank details, and every arrears or rent message is drafted for your staff to approve before it is sent.'],
      ['Can it handle leads from Bayut, Property Finder and Dubizzle?', 'Usually, yes, when the portal sends leads to your email, WhatsApp or CRM, which is how most brokerages receive them. The assistant picks them up from there and never signs in to a portal account with your password.'],
      ['How long does it take to set up?', 'About three weeks to a first working automation: one week to measure your baseline, then a two-week pilot in your own tools. Reviews follow at day 30 and day 90, and nothing goes live without your team’s approval.'],
      ['What does it cost to start?', 'The work runs inside the 90-day Growth Blueprint at AED 7,500, with tool and WhatsApp Business message fees priced with you before you commit. It starts with a free 20-minute fit call.'],
    ],
  },
  {
    slug: 'it-services-dubai',
    industryId: 'it',
    title: 'AI Automation for IT Services and Consulting Firms in Dubai | NAKSH369®',
    h1: 'AI automation for IT services and consulting firms in Dubai',
    description: 'How Dubai managed service providers and IT consultancies use AI automation for ticket triage, lead qualifying, proposal drafts, client reports and timesheets, with an honest, illustrative ROI. Free 20-minute fit call.',
    short: 'IT services and consulting, Dubai',
    intro: 'Dubai IT services and consulting firms often serve clients across the GCC and beyond, so tickets, leads and status requests arrive around the clock. The people best placed to answer them, your engineers and founders, are also the most expensive hours in the business. AI automation sorts and drafts the routine work so senior people review rather than type, and spend more of their week on billable and client work.',
    localContext: [
      'Clients across the Gulf, India and Europe mean requests arrive outside Dubai office hours. Tickets can be sorted by priority and acknowledged straight away, with urgent ones routed to whoever is on call.',
      'Proposals and statements of work for GCC buyers follow familiar structures. A first draft from your discovery notes saves senior hours, while a person sets scope, price and commitments.',
      'Many clients expect a monthly service report. It can be assembled from your ticketing and monitoring data for an engineer to check and send.',
      'Client credentials and system access never go into the assistant, and client data stays in your own systems, which matters to regulated clients in banking and government.',
    ],
    firstWorkflow: {
      name: 'Support ticket triage with a drafted first response',
      steps: ['A ticket or email arrives', 'The assistant sets a priority, tags the system involved and drafts a first response from your knowledge base', 'An engineer approves or edits the reply in one step, and urgent tickets alert the on-call person'],
      why: 'It is the largest share of the time in the example firm (about 25 hours a month) and is easy to measure: response time and engineer minutes per ticket.',
    },
    faq: [
      ['How can an IT services company in Dubai use AI automation?', 'The most common starting points are ticket triage with drafted replies, qualifying inbound leads and booking meetings, first drafts of proposals from discovery notes, monthly client reports, and timesheet chasing before invoicing. Engineers approve every customer-facing reply.'],
      ['How much time could a Dubai IT firm save?', 'For an example managed services or consulting firm of about 20 people, about 85 hours a month, worth about AED 3,420 a month at an admin rate of AED 40 an hour before tools. Much of that time belongs to engineers and founders, whose hours cost more, so the real value is often higher. We measure your own numbers first.'],
      ['Is it safe to use AI with client systems?', 'Yes, if it is built with least access. No client passwords or system access go into the assistant, keys are stored securely, and each client set-up is separate. Tools are kept patched and checked against security advisories.'],
      ['Will it replace my service desk team?', 'No. It takes the repetitive first steps, sorting, acknowledging and drafting, so your team handles more tickets with the same people and spends more time on the hard problems.'],
      ['Can client data stay in the UAE?', 'Yes, where your tools allow it. The automation runs in your own systems or cloud account, so you choose where data is kept, including a UAE region where your provider offers one. No client data is copied into a separate store.'],
      ['How long does it take to set up?', 'About three weeks to a first working automation: one week to measure your baseline, then a two-week pilot in your own tools. Reviews follow at day 30 and day 90, and nothing goes live without your team’s approval.'],
      ['What does it cost to start?', 'The work runs inside the 90-day Growth Blueprint at AED 7,500, with any tool costs priced with you before you commit. It starts with a free 20-minute fit call.'],
    ],
  },
  {
    slug: 'recruitment-dubai',
    industryId: 'recruitment',
    title: 'AI Automation for Recruitment and Staffing Agencies in Dubai | NAKSH369®',
    h1: 'AI automation for recruitment and staffing agencies in Dubai',
    description: 'How Dubai recruitment and staffing agencies use AI automation for CV summaries, interview scheduling, candidate updates and job adverts, with people making every hiring decision and an honest, illustrative ROI. Free 20-minute fit call.',
    short: 'Recruitment and staffing, Dubai',
    intro: 'Recruitment in Dubai moves fast and at volume: a single role can draw hundreds of applications from inside the UAE and abroad. Consultants lose hours to reading CVs, juggling interview times and answering “any update?” messages, which leaves less time for the calls that fill roles. AI automation prepares that work so consultants can decide faster, while a person makes every hiring decision.',
    localContext: [
      'Applications often come from candidates in several countries and time zones, so interview scheduling between candidate and client is a big share of the admin.',
      'Candidates expect updates on WhatsApp as well as email. Status messages after each stage can be prepared automatically, so no candidate is left waiting without news.',
      'Visa, work permit and labour law questions always go to your team or a qualified adviser. The assistant never answers them.',
      'Candidate data is personal data under the UAE’s data protection law, so it stays in your own systems with consent recorded, and it is never used for anything else.',
    ],
    firstWorkflow: {
      name: 'CV summaries against the job brief',
      steps: ['Applications arrive for a live role', 'The assistant summarises each CV against the brief, the must-haves and the nice-to-haves', 'The consultant reviews the summaries and decides the shortlist'],
      why: 'It is the largest time sink in the example desk (about 23 hours a month), and the consultant keeps every decision.',
    },
    faq: [
      ['Can AI help a recruitment agency in Dubai?', 'Yes, with the repetitive preparation: summarising CVs against the brief, scheduling interviews, sending candidate updates after each stage, drafting job adverts and chasing contractor timesheets. A consultant makes every shortlisting and hiring decision.'],
      ['Does the AI decide which candidates are shortlisted?', 'No. Automated screening can be unfair to candidates and is regulated in some places, so the assistant only prepares summaries and the consultant decides. That keeps your agency fair and in control.'],
      ['How much time could a Dubai recruitment desk save?', 'For an example desk of 5 to 10 consultants, about 65 hours a month, worth about AED 2,600 a month at AED 40 an hour before tools. That is an illustration, not a promise. We measure your real workload first.'],
      ['Will it answer visa or work permit questions?', 'No. Those questions always go to your team or a qualified adviser.'],
      ['Will it work with our applicant tracking system?', 'Usually, when your applicant tracking system offers official access, such as an API or an approved integration. We check this on the fit call, and if there is no safe way to connect, we tell you.'],
      ['How long does it take to set up?', 'About three weeks to a first working automation: one week to measure your baseline, then a two-week pilot in your own tools. Reviews follow at day 30 and day 90, and nothing goes live without your team’s approval.'],
      ['What does it cost to start?', 'The work runs inside the 90-day Growth Blueprint at AED 7,500, with tool and WhatsApp Business message fees priced with you before you commit. It starts with a free 20-minute fit call.'],
    ],
  },
];
