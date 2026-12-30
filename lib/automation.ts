// AI automation figures for /ai-automation. Every number here is an illustrative estimate for one
// example firm, built from public wage data. Task volumes and minutes are a starting model, replaced
// by the client's own measured numbers on the fit call. Never present these as results or promises.

export type AutomationIndustry = {
  id: string;
  name: string;
  tier: 'primary' | 'secondary';
  modelFirm: string;
  outcome: string;
  hoursPerMonth: number;
  tasks: [string, string][]; // [automation, hours back a month]
  guardrail: string;
  markets: string;
};

export const AUTOMATION_INDUSTRIES: AutomationIndustry[] = [
  {
    id: 'property',
    name: 'Property management and real estate',
    tier: 'primary',
    modelFirm: 'a firm managing a few hundred units',
    outcome: 'Every buyer, tenant and owner hears back fast, and your team spends its day on viewings and owners instead of chasing.',
    hoursPerMonth: 73.7,
    tasks: [
      ['A first reply and qualifying questions for portal, website and WhatsApp enquiries', '27'],
      ['Viewing bookings, confirmations and reminders', '14'],
      ['Maintenance requests taken in with photos and sent to the right contractor', '15'],
      ['Rent-due and arrears reminders drafted for your staff to approve', '10'],
      ['Lease renewal reminders and document checklists', '8'],
    ],
    guardrail: 'Your staff approve every arrears message, your property system stays the record, and tenant ID documents never pass through the assistant.',
    markets: 'Dubai, Sydney and Melbourne, London and New York',
  },
  {
    id: 'it',
    name: 'IT services and consulting',
    tier: 'primary',
    modelFirm: 'a managed services or consulting firm of about 20 people',
    outcome: 'Proposals go out faster, no lead waits for a reply, and senior people get back to billable and client work.',
    hoursPerMonth: 85.4,
    tasks: [
      ['Support tickets sorted by priority, with a first response drafted', '25'],
      ['Inbound leads asked the right questions and booked into a meeting', '13'],
      ['A first draft of a proposal or statement of work from discovery notes', '20'],
      ['Monthly client service reports pulled from ticket and monitoring data', '15'],
      ['Timesheet chasing and invoice preparation', '12'],
    ],
    guardrail: 'No client passwords or system access go into the assistant, engineers approve every customer-facing reply, and client data stays in your own systems.',
    markets: 'Dubai, Singapore and New York',
  },
  {
    id: 'recruitment',
    name: 'Recruitment and staffing',
    tier: 'primary',
    modelFirm: 'a desk of 5 to 10 consultants',
    outcome: 'Shortlists go out faster, every candidate gets an update, and consultants spend more time on the calls that fill roles.',
    hoursPerMonth: 65,
    tasks: [
      ['A summary of each CV against the job brief, for the consultant to review', '23'],
      ['Interview scheduling between candidate and client', '15'],
      ['Candidate status updates after each stage', '13'],
      ['First drafts of job adverts and a posting checklist', '8'],
      ['Chasing contractor timesheets and compliance documents', '7'],
    ],
    guardrail: 'A person makes every shortlisting decision. Automated screening can be unfair to candidates and is regulated in some places, such as New York City, so the assistant only prepares and never decides.',
    markets: 'Singapore and London',
  },
  {
    id: 'multisite',
    name: 'Multi-location salons, fitness studios and restaurants',
    tier: 'secondary',
    modelFirm: 'a group with three locations',
    outcome: 'Every branch answers fast, front-desk staff stay with the guests in front of them, and the owner gets one daily summary.',
    hoursPerMonth: 107,
    tasks: [
      ['Booking and common questions on WhatsApp, Instagram and phone callbacks, sent to the right branch', '65'],
      ['Reminders, reschedules and no-show follow-up', '30'],
      ['Review reply drafts and rebooking nudges', '12'],
    ],
    guardrail: 'Your booking system stays the record, health, allergy and treatment questions go to staff, and reminders go only to customers who agreed to receive them.',
    markets: 'all five markets, for groups with three or more locations',
  },
];

export type AutomationCity = { id: string; name: string; currency: string; rate: number; rateNote: string };

// Conservative hourly floors for admin and coordinator work, wage only (before visas, insurance,
// pension or super). Sources are named on the page.
export const AUTOMATION_CITIES: AutomationCity[] = [
  { id: 'dubai', name: 'Dubai', currency: 'AED', rate: 40, rateNote: 'an estimate from SME receptionist pay guides' },
  { id: 'singapore', name: 'Singapore', currency: 'SGD', rate: 16, rateNote: 'an estimate from the Ministry of Manpower 2025 wage survey' },
  { id: 'australia', name: 'Sydney or Melbourne', currency: 'AUD', rate: 26.44, rateNote: 'the national minimum wage from 1 July 2026' },
  { id: 'london', name: 'London', currency: 'GBP', rate: 15.45, rateNote: 'the London Living Wage for 2026-27' },
  { id: 'newyork', name: 'New York', currency: 'USD', rate: 28.72, rateNote: 'the mean office and admin support wage, May 2025' },
];

export function timeValue(hours: number, rate: number) {
  return Math.round((hours * rate) / 10) * 10;
}

// More industries that fit the same approach. No hour estimates yet: their numbers are measured
// on the fit call, so they are kept out of the estimate tool on purpose.
export type ExtraIndustry = { id: string; name: string; useCase: string; workflow: string[]; safeguard: string };

export const MORE_INDUSTRIES: ExtraIndustry[] = [
  {
    id: 'formation',
    name: 'Company formation and professional services',
    useCase: 'Client onboarding: document checklists, missing-item reminders and progress updates.',
    workflow: ['Collect only the documents needed, through a secure portal you approve', 'Check what is missing and draft the status update', 'An adviser reviews every substantive decision'],
    safeguard: 'Less back-and-forth for your team. It never approves KYC or gives legal, tax or immigration advice.',
  },
  {
    id: 'logistics',
    name: 'Logistics and freight',
    useCase: 'Quote requests and shipment status updates.',
    workflow: ['Capture each enquiry in a structured form', 'Draft a quote from your approved rate tables', 'A dispatcher checks exceptions and sends the approved update'],
    safeguard: 'Faster quotes, while your people own rates, commitments and exceptions.',
  },
  {
    id: 'home',
    name: 'Home services and trades',
    useCase: 'Job enquiries and appointment scheduling while technicians are out on jobs.',
    workflow: ['Capture location, job type and availability', 'Offer slots from your approved calendars', 'Your dispatcher confirms estimates and urgent work'],
    safeguard: 'Less scheduling admin. No diagnosis and no automatic commitments.',
  },
  {
    id: 'clinics',
    name: 'Clinics and dental practices (front desk only)',
    useCase: 'Non-clinical reception work: opening hours, scheduling and reminders.',
    workflow: ['Answer approved non-clinical questions', 'Send appointment reminders to patients who agreed to them', 'Pass anything clinical, urgent or sensitive straight to staff'],
    safeguard: 'Less routine reception work. No medical advice, and no patient records without approved safeguards.',
  },
];

// Default monthly tool and running-cost guess per currency, for the net value in the estimate tool.
export const DEFAULT_TOOL_COST: Record<string, number> = { AED: 200, SGD: 70, AUD: 120, GBP: 60, USD: 60 };
