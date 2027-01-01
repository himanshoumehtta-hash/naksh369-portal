// Data for the "Find your use cases" tool on /ai-automation. All estimates are illustrative.
export type Drain = 'enquiries' | 'scheduling' | 'documents' | 'followups' | 'reporting';

export const DRAINS: [Drain, string][] = [
  ['enquiries', 'Answering the same enquiries and questions'],
  ['scheduling', 'Booking, rescheduling and reminders'],
  ['documents', 'Chasing documents, forms and approvals'],
  ['followups', 'Following up on leads, quotes and payments'],
  ['reporting', 'Writing reports, proposals and updates'],
];

export const TEAM_SIZES: [string, string, number][] = [
  ['xs', '1 to 5 people', 3], ['s', '6 to 15 people', 10], ['m', '16 to 50 people', 30], ['l', 'More than 50 people', 60],
];

export const ENQUIRY_LEVELS: [string, string, number][] = [
  ['a', 'Fewer than 50 a month', 30], ['b', '50 to 200 a month', 120], ['c', '200 to 500 a month', 350], ['d', 'More than 500 a month', 700],
];

export const SYSTEMS: string[] = ['WhatsApp', 'Email', 'A CRM or booking system', 'Spreadsheets'];

// Transparent, conservative assumptions used in the estimate.
export const MINUTES_SAVED_PER_ENQUIRY = 5;
export const ADMIN_HOURS_SAVED_PER_PERSON = 2;

type UseCase = [Drain, string];
export type FinderIndustry = { id: string; name: string; cases: UseCase[]; guardrail: string };

export const FINDER_INDUSTRIES: FinderIndustry[] = [
  { id: 'property', name: 'Property management and real estate', guardrail: 'Staff approve every arrears message, and tenant ID documents never pass through the assistant.', cases: [
    ['enquiries', 'A first reply and qualifying questions for portal, website and WhatsApp enquiries'],
    ['scheduling', 'Viewing bookings, confirmations and reminders'],
    ['documents', 'Maintenance requests taken in with photos and sent to the right contractor'],
    ['followups', 'Rent-due and renewal reminders drafted for your staff to approve'],
  ] },
  { id: 'it', name: 'IT services and consulting', guardrail: 'No client passwords or system access go into the assistant, and engineers approve every customer reply.', cases: [
    ['enquiries', 'Support tickets sorted by priority, with a first response drafted'],
    ['followups', 'Inbound leads qualified and booked into a meeting'],
    ['reporting', 'A first draft of a proposal or monthly client report'],
    ['documents', 'Timesheet chasing before invoicing'],
  ] },
  { id: 'recruitment', name: 'Recruitment and staffing', guardrail: 'A consultant makes every shortlisting and hiring decision.', cases: [
    ['documents', 'A summary of each CV against the job brief, for the consultant to review'],
    ['scheduling', 'Interview scheduling between candidate and client'],
    ['followups', 'Candidate status updates after each stage'],
    ['reporting', 'First drafts of job adverts'],
  ] },
  { id: 'multisite', name: 'Multi-location salons, spas, fitness and restaurants', guardrail: 'Health, allergy and treatment questions go to staff, and reminders go only to customers who agreed.', cases: [
    ['enquiries', 'Bookings and common questions on WhatsApp and Instagram, sent to the right branch'],
    ['scheduling', 'Reminders, reschedules and no-show follow-up'],
    ['followups', 'Review reply drafts and rebooking nudges'],
    ['reporting', 'One daily summary across branches for the owner'],
  ] },
  { id: 'formation', name: 'Company formation and PRO services', guardrail: 'It never approves KYC or gives legal or immigration advice.', cases: [
    ['documents', 'Document checklists and missing-item reminders for each client'],
    ['enquiries', 'First replies to package and pricing enquiries'],
    ['followups', 'Status updates as each licence or visa step moves'],
    ['reporting', 'A weekly pipeline summary of every open application'],
  ] },
  { id: 'cosec', name: 'Corporate secretarial and compliance', guardrail: 'A qualified person reviews every filing and compliance decision.', cases: [
    ['followups', 'Renewal and filing-deadline reminders for each client entity'],
    ['documents', 'Collecting signed resolutions and supporting documents'],
    ['reporting', 'First drafts of routine minutes and status reports'],
    ['enquiries', 'Answers to common client questions from your approved notes'],
  ] },
  { id: 'agency', name: 'Digital, creative and marketing agencies', guardrail: 'Nothing is published for a client without their approval.', cases: [
    ['reporting', 'Monthly client reports pulled from ad and analytics data'],
    ['enquiries', 'New-business enquiries qualified and booked into a call'],
    ['documents', 'Chasing client approvals, assets and feedback'],
    ['followups', 'Proposal follow-ups and timesheet reminders'],
  ] },
  { id: 'home', name: 'Home services and field maintenance', guardrail: 'Your dispatcher confirms estimates and urgent work, with no automatic commitments.', cases: [
    ['enquiries', 'Job enquiries captured with location, job type and photos'],
    ['scheduling', 'Technician slots offered from your calendars, with reminders'],
    ['followups', 'Quote follow-ups and payment reminders'],
    ['reporting', 'Job completion notes turned into a client summary'],
  ] },
  { id: 'law', name: 'Boutique law, conveyancing and immigration', guardrail: 'Intake and document chasing only. A lawyer reviews and signs off everything, and it gives no legal advice.', cases: [
    ['enquiries', 'New-matter intake questions before the first consultation'],
    ['documents', 'Chasing client documents against a checklist for each matter'],
    ['scheduling', 'Consultation booking and reminders'],
    ['followups', 'Status updates to clients as a matter moves'],
  ] },
  { id: 'insurance', name: 'Insurance and mortgage brokers', guardrail: 'It gives no financial advice, and an adviser handles every recommendation.', cases: [
    ['documents', 'Collecting the documents each application needs'],
    ['followups', 'Renewal reminders and quote follow-ups'],
    ['enquiries', 'First replies and fact-find questions for new enquiries'],
    ['reporting', 'A summary of each case for the adviser'],
  ] },
  { id: 'trading', name: 'Wholesale and B2B trading', guardrail: 'Prices, credit terms and commitments stay with your team.', cases: [
    ['enquiries', 'Quote requests captured and priced from your approved price list'],
    ['followups', 'Order status updates and payment reminders'],
    ['documents', 'Chasing purchase orders and delivery paperwork'],
    ['reporting', 'A daily sales and stock summary'],
  ] },
  { id: 'fitout', name: 'Architecture, interior design and fit-out', guardrail: 'Designs, scope and pricing are always set by your team.', cases: [
    ['enquiries', 'Project enquiries qualified by size, budget and timeline'],
    ['documents', 'Chasing client approvals, drawings sign-off and site documents'],
    ['reporting', 'Weekly progress updates for clients'],
    ['scheduling', 'Site visit and meeting scheduling'],
  ] },
  { id: 'training', name: 'Private training institutes', guardrail: 'Admissions decisions and refunds stay with your staff.', cases: [
    ['enquiries', 'Course enquiries answered, with the right course suggested'],
    ['scheduling', 'Trial class or counselling bookings and reminders'],
    ['followups', 'Fee reminders and enrolment follow-ups'],
    ['documents', 'Collecting enrolment documents'],
  ] },
  { id: 'logistics', name: 'Logistics and freight', guardrail: 'Your people own rates, commitments and exceptions.', cases: [
    ['enquiries', 'Quote requests captured in a structured form'],
    ['followups', 'Shipment status updates for customers'],
    ['documents', 'Chasing shipping documents'],
    ['reporting', 'A daily exceptions summary for the dispatcher'],
  ] },
  { id: 'clinics', name: 'Clinics and dental practices (front desk only)', guardrail: 'No medical advice. Anything clinical or urgent goes straight to staff.', cases: [
    ['enquiries', 'Answers to approved non-clinical questions'],
    ['scheduling', 'Appointment reminders to patients who agreed to them'],
    ['followups', 'Recall reminders for routine check-ups'],
    ['documents', 'Collecting forms before the visit'],
  ] },
];
