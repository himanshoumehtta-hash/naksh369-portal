import type { Metadata } from 'next';
import LegalPage, { Section } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Contact · NAKSH369 · Mehtta Nova FZCO, Dubai',
  description: 'Contact NAKSH369, a brand of Mehtta Nova FZCO, Premises 92937-001, IFZA Business Park, Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, UAE. Trade Licence No. 92937.',
  alternates: { canonical: '/contact' },
};

const sections: Section[] = [
  { h: 'Company details', body: [
    { list: [
      'Company: Mehtta Nova FZCO',
      'Brand: NAKSH369®',
      'Free zone: IFZA (International Free Zone Authority), Dubai',
      'Address: Premises 92937-001, IFZA Business Park, Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, United Arab Emirates',
      'Trade Licence No.: 92937',
      'Licensed activities: Natural Science Research; Innovation and AI Research and Consultancy; Cyber Risk Management',
    ] },
  ] },
  { h: 'How to reach us', body: [
    'WhatsApp is the fastest way to reach us for bookings, payments, refunds, cancellations and privacy requests.',
    { list: [
      'WhatsApp: +91 83559 04017',
      'Instagram: @naksh3692026',
      'Facebook: NAKSH369',
    ] },
    'Please include your name and, for an order, your payment reference.',
  ] },
  { h: 'Where we work', body: [
    'All readings and consultations are delivered online, worldwide. Consultations are 30 minutes, in English or Hindi, or in Arabic, Spanish, French or German with translation support.',
  ] },
  { h: 'Complaints', body: [
    'If something has gone wrong, message us on WhatsApp and we will reply as soon as we can. Our Refund Policy and Cancellation Policy explain what we will do.',
  ] },
];

export default function ContactPage() {
  return (
    <>
      <LegalPage title="Contact us" intro="NAKSH369 is a brand of Mehtta Nova FZCO, a company registered in Dubai, United Arab Emirates." sections={sections} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Organization', name: 'Mehtta Nova FZCO', brand: 'NAKSH369',
        url: 'https://www.naksh369.com/', telephone: '+918355904017',
        address: { '@type': 'PostalAddress', streetAddress: 'Premises 92937-001, IFZA Business Park, Building A1, Dubai Digital Park, Dubai Silicon Oasis', addressLocality: 'Dubai', addressCountry: 'AE' },
      }) }} />
    </>
  );
}
