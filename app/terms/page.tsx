import type { Metadata } from 'next';
import LegalPage, { Section } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms and Conditions · NAKSH369',
  description: 'Terms for NAKSH369 readings and consultations, sold by Mehtta Nova FZCO, IFZA Free Zone, Dubai, UAE.',
  alternates: { canonical: '/terms' },
};

const sections: Section[] = [
  { h: 'Who we are', body: [
    'NAKSH369® is a brand of Mehtta Nova FZCO, a company registered in IFZA Free Zone, Dubai, with its address at Premises 92937-001, IFZA Business Park, Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, United Arab Emirates, Trade Licence No. 92937 ("we", "us", "the Company").',
    'Mehtta Nova FZCO’s licensed activities are Natural Science Research, Innovation and AI Research and Consultancy, and Cyber Risk Management.',
    'When you buy a reading or consultation on naksh369.com, on WhatsApp or through any of our social media accounts, your contract is with Mehtta Nova FZCO and not with any individual.',
  ] },
  { h: 'Agreeing to these terms', body: [
    'By using this website, sending us your details or paying for a reading, you agree to these Terms and Conditions, our Privacy Policy, Refund Policy, Cancellation Policy and Legal Disclaimer, which form one agreement. If you do not agree, please do not use our services.',
    'You must be 18 or older to buy a reading. If you share the details of another person, including a child, you confirm that you are allowed to share them and that you have their consent, or their parent or guardian’s consent.',
  ] },
  { h: 'What we offer', body: [
    'We offer readings in Vedic astrology, numerology, tarot and palmistry, as written answers, reports and online consultations. Consultations are 30 minutes, held online, in English or Hindi, or in Arabic, Spanish, French or German with translation support.',
    'Our current readings, prices and delivery times are shown on the website when you order. The free Moment chart is an automated calculation and is offered as it is.',
    'Every reading is guidance for personal reflection. A reading is not a prediction, and no result or outcome is guaranteed.',
  ] },
  { h: 'What we never do', body: [
    'We do not predict or advise on the following, and we will decline or refund any request about them:',
    { list: [
      'death, lifespan or the timing of death;',
      'gambling, betting or lottery results;',
      'anything to do with drugs;',
      'shares, specific securities or the stock market;',
      'election or sports outcomes;',
      'the gender of an unborn child.',
    ] },
    'A reading is not legal, financial, investment, medical, psychological or criminal-law advice. For those matters, please speak to a qualified professional. Your decisions remain your own.',
  ] },
  { h: 'Orders and payment', body: [
    'Prices are shown in your local currency on the website. Payment is taken by Mehtta Nova FZCO, through the payment methods shown on the website at the time you order. We confirm your order on WhatsApp once payment is received.',
    'Please keep your payment reference. We do not store card details on this website.',
  ] },
  { h: 'Delivery', body: [
    'We aim to deliver within the time shown for each reading, counted from when we have both your payment and the birth details we need. If we cannot meet that time, we will tell you and you may cancel for a full refund.',
  ] },
  { h: 'Refunds and cancellations', body: [
    'Refunds are covered by our Refund Policy, and cancelling or rescheduling a consultation by our Cancellation Policy. In short, if you are not satisfied, you may ask for a full refund on WhatsApp within 7 days of receiving your reading.',
  ] },
  { h: 'Your responsibilities', body: [
    'You agree to give accurate birth details, to use our services lawfully and respectfully, and not to use a reading to harm, pressure or deceive anyone.',
    'You agree to cover Mehtta Nova FZCO for any claim or loss caused by false details you give us, or by your use of someone else’s details without their consent.',
  ] },
  { h: 'Intellectual property', body: [
    'Your reading is for your own personal use. The website, the NAKSH369® and Know Your Moment® names, the NAKSH Activation Framework™, and all reports, text, designs and videos belong to Mehtta Nova FZCO or its licensors. You may not copy, resell or publish them without our written permission.',
  ] },
  { h: 'Liability', body: [
    'As far as the law allows, the total liability of Mehtta Nova FZCO, its group companies, partners and vendors for any reading is limited to the fee you paid for that reading. We are not liable for indirect or consequential loss, or for decisions you make after a reading.',
    'Neither Mehtta Nova FZCO nor its owners, directors or staff personally guarantee any reading or prediction. As far as the law allows, any claim can be made only against Mehtta Nova FZCO, not against its owners, directors or staff personally. Our Legal Disclaimer explains this in more detail.',
    'Nothing in these terms limits rights the law gives you that cannot be excluded.',
  ] },
  { h: 'Third-party services', body: [
    'We use outside services such as WhatsApp, banks, payment providers, hosting and email providers to run NAKSH369. Their own terms apply to your use of them, and we are not responsible for their availability or actions.',
  ] },
  { h: 'Changes to these terms', body: [
    'We may update these terms from time to time. The version shown on this page when you place an order applies to that order.',
  ] },
  { h: 'Law and disputes', body: [
    'These terms are governed by the laws of the United Arab Emirates as applied in the Emirate of Dubai. The courts of Dubai have jurisdiction, except where the law of your country lets you bring a claim there.',
    'Before starting any formal claim, please message us so we can try to put things right.',
  ] },
  { h: 'Contact', body: [
    'Mehtta Nova FZCO, Premises 92937-001, IFZA Business Park, Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, United Arab Emirates. WhatsApp: +91 83559 04017. More details are on our Contact page.',
  ] },
];

export default function TermsPage() {
  return <LegalPage title="Terms and Conditions" sections={sections} />;
}
