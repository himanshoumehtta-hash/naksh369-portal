import type { Metadata } from 'next';
import LegalPage, { Section } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Legal Disclaimer · NAKSH369',
  description: 'NAKSH369 readings are guidance for reflection. Limits of liability for Mehtta Nova FZCO, its owners, group companies, partners and vendors.',
  alternates: { canonical: '/disclaimer' },
};

const sections: Section[] = [
  { h: 'Guidance, not prediction', body: [
    'NAKSH369 readings in astrology, numerology, tarot and palmistry are offered as guidance for personal reflection. They are interpretations, not facts or predictions, and no result, event or outcome is guaranteed.',
    'Your choices, and what follows from them, remain your own.',
  ] },
  { h: 'Not professional advice', body: [
    'Nothing on this website, in a reading, a consultation, a report, a video or a social media post is legal, financial, investment, tax, medical, psychological or criminal-law advice. We do not diagnose or treat any condition. For those matters, please speak to a qualified professional.',
    'If you are unwell or in danger, please contact a doctor or your local emergency services.',
  ] },
  { h: 'Topics we never predict', body: [
    { list: [
      'death, lifespan or the timing of death;',
      'gambling, betting or lottery results;',
      'anything to do with drugs;',
      'shares, specific securities or the stock market;',
      'election or sports outcomes;',
      'the gender of an unborn child.',
    ] },
  ] },
  { h: 'Who you deal with', body: [
    'NAKSH369® is a brand of Mehtta Nova FZCO, IFZA Free Zone, Dubai, UAE (Trade Licence No. 92937). Every reading is sold and delivered by the Company.',
    'Neither Mehtta Nova FZCO nor its founder, owners, shareholders, directors or staff personally guarantee any reading or prediction. As far as the law allows, any claim about our services can be made only against Mehtta Nova FZCO, and not against its founder, owners, shareholders, directors or staff personally.',
  ] },
  { h: 'Group companies, partners and vendors', body: [
    'In this disclaimer, "group companies" means any company that controls, is controlled by, or is under common control with Mehtta Nova FZCO. "Partners" means astrologers, teachers and other professionals who work with us. "Vendors" means the outside providers we use, such as software developers, hosting, payment, messaging and email services.',
    'As far as the law allows, the total liability of Mehtta Nova FZCO, its group companies, partners and vendors together, for any reading or consultation, is limited to the fee you paid for it. None of them is liable for indirect or consequential loss, lost profits or opportunities, or for any decision you take after a reading.',
    'Group companies, partners and vendors do not make any promise to you about a reading, and no claim about a reading can be made against them.',
  ] },
  { h: 'Your responsibility for the details you give', body: [
    'You agree to cover Mehtta Nova FZCO, its group companies, partners and vendors for any claim or loss caused by false details you give us, or by your use of someone else’s details without their consent.',
  ] },
  { h: 'Website content, examples and reviews', body: [
    'Articles, videos, sample readings and reading scenarios on this website and our social media are general information and illustrations. They are not a reading of your chart.',
    'Client reviews describe one person’s own experience. Your experience may differ.',
    'The free Moment chart is an automated calculation offered as it is. Birth times and places you enter affect the result.',
  ] },
  { h: 'Rights the law protects', body: [
    'Nothing in this disclaimer limits rights the law gives you that cannot be excluded, or liability that the law does not allow us to limit.',
  ] },
  { h: 'Law', body: [
    'This disclaimer is governed by the laws of the United Arab Emirates as applied in Dubai, and the courts of Dubai have jurisdiction, except where the law of your country lets you bring a claim there.',
  ] },
];

export default function DisclaimerPage() {
  return <LegalPage title="Legal Disclaimer" sections={sections} />;
}
