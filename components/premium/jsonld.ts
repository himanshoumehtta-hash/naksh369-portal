import { OFFERS, PRICE, FAQ, type Market } from '@/lib/premium';

/** Structured data for the premium pages: business, founder, offers and the visible FAQ. */
export function premiumJsonLd(market?: Market) {
  const url = 'https://www.naksh369.com/' + (market ? market.slug : '');
  const faq = FAQ(market ? market.cur : 'AED');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService', '@id': 'https://www.naksh369.com/#business', name: 'NAKSH369', slogan: 'Know Your Moment®. Grow Your Business. Elevate Your Life.',
        description: 'NAKSH369 Private Advisory: one-to-one growth strategy and decision timing for founders, senior leaders and families, by Himanshou Mehtta, Life & Growth Strategist, with Vedic astrology and numerology as an optional lens. Online from Dubai for clients in the UAE, Singapore, Australia, the UK and the US.',
        url: 'https://www.naksh369.com/', telephone: '+918355904017', priceRange: 'AED 7,500–48,000',
        areaServed: ['United Arab Emirates', 'Singapore', 'Australia', 'United Kingdom', 'United States'],
        parentOrganization: { '@type': 'Organization', name: 'Mehtta Nova FZCO' },
        address: { '@type': 'PostalAddress', streetAddress: 'Premises 92937-001, IFZA Business Park, Building A1, Dubai Digital Park, Dubai Silicon Oasis', addressLocality: 'Dubai', addressCountry: 'AE' },
        founder: { '@id': 'https://www.naksh369.com/#founder' },
        sameAs: ['https://instagram.com/naksh3692026', 'https://www.facebook.com/share/1GmnRFiq7t/', 'https://www.youtube.com/@HimanshouMehtta-y5r'],
        makesOffer: OFFERS.map(o => ({ id: o.id, name: o.name })).map(o => ({
          '@type': 'Offer', name: o.name, priceCurrency: 'AED', price: o.id === 'dr' ? 0 : PRICE[o.id].AED, url: url + '#offers',
        })),
        review: [
          { '@type': 'Review', author: { '@type': 'Person', name: 'Senior Lawyer, Mumbai' }, reviewRating: { '@type': 'Rating', ratingValue: 9, bestRating: 10, worstRating: 1 }, reviewBody: 'I recently received this reading and found it to be deeply insightful and thoughtfully structured. I particularly appreciated the timelines and actionable guidance, which made the reading not just informative but genuinely useful.' },
          { '@type': 'Review', author: { '@type': 'Person', name: 'Technology Director, Bangalore' }, reviewRating: { '@type': 'Rating', ratingValue: 9, bestRating: 10, worstRating: 1 }, reviewBody: 'I truly appreciate the effort, time and energy that you have spent, for me. Very very few people will do this.' },
          { '@type': 'Review', author: { '@type': 'Person', name: 'Stock Market Professional, Mumbai' }, reviewRating: { '@type': 'Rating', ratingValue: 9, bestRating: 10, worstRating: 1 } },
        ],
      },
      { '@type': 'Person', '@id': 'https://www.naksh369.com/#founder', name: 'Himanshou Mehtta', jobTitle: 'Life & Growth Strategist; student of Vedic astrology; Sutradhar, NAKSH369', worksFor: { '@id': 'https://www.naksh369.com/#business' }, sameAs: ['https://www.linkedin.com/in/himanshou-m-165b7a5', 'https://www.youtube.com/@HimanshouMehtta-y5r', 'https://instagram.com/hims_mehta', 'https://x.com/himanshouMehtta'] },
      { '@type': 'FAQPage', mainEntity: [...faq, ...(market ? market.founder.faq : [])].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };
}
