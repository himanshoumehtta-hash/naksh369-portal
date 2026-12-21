import type { Metadata } from 'next';
import LegalPage, { Section } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Cancellation Policy · NAKSH369',
  description: 'How to cancel or reschedule a NAKSH369 reading or 30-minute online consultation.',
  alternates: { canonical: '/cancellation-policy' },
};

const sections: Section[] = [
  { h: 'Cancelling before your reading', body: [
    'You can cancel any paid reading at any time before we deliver it, and we will refund the full amount to your original payment method. Message us on WhatsApp at +91 83559 04017 with your name and payment reference.',
  ] },
  { h: 'Rescheduling a consultation', body: [
    'Consultations are 30 minutes and held online. To move your slot, message us on WhatsApp at least 2 hours before it starts, and we will offer you a new time at no cost.',
    'If you miss a consultation without telling us, we will offer you one new slot. You can still ask for a refund within 7 days under our Refund Policy.',
  ] },
  { h: 'If we need to cancel', body: [
    'If we have to cancel or move your consultation, we will tell you as early as we can and offer a new time or a full refund, whichever you prefer.',
    'We may also cancel an order, with a full refund, if the request is about a topic we never predict, if the details given are false or used without consent, or if our services are misused.',
  ] },
  { h: 'After delivery', body: [
    'Once a reading has been delivered, our 7-day Refund Policy applies.',
  ] },
  { h: 'Who this applies to', body: [
    'This policy is part of our Terms and Conditions with Mehtta Nova FZCO, IFZA Free Zone, Dubai, UAE (Trade Licence No. 92937).',
  ] },
];

export default function CancellationPage() {
  return <LegalPage title="Cancellation Policy" sections={sections} />;
}
