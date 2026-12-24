import type { Metadata } from 'next';
import LegalPage, { Section } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Refund Policy · NAKSH369',
  description: '7-day full refund on NAKSH369 readings, returned to your original payment method.',
  alternates: { canonical: '/refund-policy' },
};

const sections: Section[] = [
  { h: '7-day full refund', body: [
    'If you are not satisfied with a paid reading or a single consultation, message us on WhatsApp at +91 83559 04017 within 7 days of receiving it, and we will refund the full amount you paid. No questions asked.',
    'Please include your name, the reading you bought and your payment reference, so we can find your payment quickly.',
  ] },
  { h: 'Growth Blueprint and other programmes', body: [
    'The 7-day refund above covers readings and single consultations. For the Growth Blueprint and Founder Annual Advisory, the scope, fee and refund terms are confirmed in writing before you pay.',
    'If you decide not to go ahead, you get a full refund up to your second session. After the second session has taken place, fees already paid are not refunded.',
  ] },
  { h: 'How the money comes back', body: [
    'We return the refund to your original payment method, and we send it within 48 hours of your request. Your bank or payment provider may take a few more working days to show it on your account.',
    'Refunds are made in the currency and to the account you paid from. We do not refund to a different person or account.',
  ] },
  { h: 'Readings we cannot deliver', body: [
    'If we cannot deliver your reading, if we decline a request because it falls under the topics we never predict, or if we miss the delivery time and you choose to cancel, we refund you in full without you needing to ask.',
  ] },
  { h: 'Free readings', body: [
    'The free Moment chart and any other free content involve no payment, so there is nothing to refund.',
  ] },
  { h: 'Duplicate or mistaken payments', body: [
    'If you paid twice or paid the wrong amount by mistake, message us with both payment references and we will refund the extra amount.',
  ] },
  { h: 'Who refunds you', body: [
    'Refunds are made by Mehtta Nova FZCO, IFZA Free Zone, Dubai, UAE (Trade Licence No. 92937), the company that sold you the reading. This policy does not limit any refund rights the law gives you that cannot be excluded.',
  ] },
];

export default function RefundPage() {
  return <LegalPage title="Refund Policy" sections={sections} />;
}
