import type { Metadata } from 'next';
import LegalPage, { Section } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy · NAKSH369',
  description: 'How Mehtta Nova FZCO collects, uses and protects your birth details and contact information for NAKSH369 readings.',
  alternates: { canonical: '/privacy' },
};

const sections: Section[] = [
  { h: 'Who is responsible for your data', body: [
    'Mehtta Nova FZCO, Premises 92937-001, IFZA Business Park, Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, United Arab Emirates (Trade Licence No. 92937), which runs NAKSH369®, decides how your personal data is used. You can reach us on WhatsApp at +91 83559 04017 about anything in this policy.',
  ] },
  { h: 'What we collect', body: [
    { list: [
      'Birth details: date, time and place of birth, and the name you give.',
      'Contact details: mobile or WhatsApp number, and your email address if you create an account.',
      'Your questions and the messages you send us, and any palm or other photos you choose to send for a reading.',
      'When you take the MOMENT Discovery: your goal and answers, your six scores, your name, country, email, WhatsApp number, preferred language and contact channel, any Instagram or Facebook link you add, your acceptance of the disclaimer, and the page or campaign that brought you to the site.',
      'When you use a free NAKSH369 tool (Business Growth Diagnostic, Career Growth Scorecard, AI Sales Readiness Test or the 2027 Personal Growth Planner): your answers and area scores, your name, country, email and WhatsApp number, the options you ticked, your acceptance of the disclaimer, and the page or campaign that brought you to the site. What you type inside the planner stays in your browser and is not sent to us.',
      'When you use the free Face and Palm Reading: nothing. Your palm and face photos are read inside your own browser, are never uploaded, sent to us or stored, are not used to train any AI, and are cleared when you delete them or leave the page.',
      'Payment details: the amount, date and payment reference, or a screenshot you send. We do not receive or store full card or bank details on this website.',
      'Basic technical data, such as your browser type, and settings saved in your own browser (your currency, language and sign-in).',
    ] },
  ] },
  { h: 'Why we use it', body: [
    { list: [
      'to prepare and deliver your reading or consultation;',
      'to contact you about your order on WhatsApp, email or phone;',
      'to keep your free Life Map contact details (name, email and WhatsApp, never your birth details) and follow up about your report; to send your MOMENT Discovery result to your email and WhatsApp, and to send only the free insights, app launch news or fit-call contact that you ticked;',
      'to take payments, give refunds and keep accounting records the law requires;',
      'to keep the website secure and working.',
    ] },
    'We use your data with your consent, which you give when you tick the box before paying or sending your details, and to carry out our agreement with you. You can withdraw consent at any time. We do not use your birth details for advertising.',
  ] },
  { h: 'Who we share it with', body: [
    'We never sell your data. We share it only with providers that help us run NAKSH369, and only as much as they need:',
    { list: [
      'website hosting and security (Netlify and Cloudflare);',
      'account and database services (Supabase) and email delivery (SendGrid);',
      'messaging (WhatsApp, run by Meta);',
      'astrology calculation and AI services that help us prepare some reports;',
      'our bank and payment providers.',
    ] },
    'We may also share data when the law, a court or a government authority requires it.',
  ] },
  { h: 'Where your data is kept', body: [
    'Our providers may store data outside the UAE, including in India, the European Union and the United States. When this happens, we rely on the safeguards those providers offer for international transfers.',
  ] },
  { h: 'How long we keep it', body: [
    'We keep your birth details and messages only as long as we need them for your readings, and we delete them when you ask. Payment and invoice records are kept for the period the law requires.',
  ] },
  { h: 'Your rights', body: [
    'You can ask us to show you the data we hold about you, correct it, delete it, stop using it or send you a copy. Message us on WhatsApp at +91 83559 04017 and we will reply within 30 days.',
    'These rights apply under the UAE Personal Data Protection Law (Federal Decree-Law No. 45 of 2021), and where they apply to you, India’s Digital Personal Data Protection Act 2023 and the EU and UK GDPR. You may also complain to the data protection authority in your country.',
  ] },
  { h: 'Children', body: [
    'Our services are for adults. A parent or guardian may share a child’s birth details for a reading about that child. We do not knowingly collect data directly from children under 18.',
  ] },
  { h: 'Browser storage and cookies', body: [
    'We do not use advertising cookies. Our website saves a few settings in your own browser, such as your chosen currency and language, and your sign-in if you have an account. Our security provider may set a cookie that protects the site from abuse. You can clear these at any time in your browser settings.',
  ] },
  { h: 'Security', body: [
    'We use encrypted connections, access controls and trusted providers to protect your data. No system is completely secure, so please tell us at once if you think your data has been misused.',
  ] },
  { h: 'Changes', body: [
    'We will update this page if we change how we use your data, and show the new date at the top.',
  ] },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" sections={sections} />;
}
