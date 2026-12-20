export type Lang = 'ar'|'es'|'fr'|'de'|'hi';
export const LANGS: { code: 'en'|Lang; label: string; href: string }[] = [
  { code: 'en', label: 'English', href: '/' },
  { code: 'hi', label: 'हिन्दी', href: '/hi' },
  { code: 'ar', label: 'العربية', href: '/ar' },
  { code: 'es', label: 'Español', href: '/es' },
  { code: 'fr', label: 'Français', href: '/fr' },
  { code: 'de', label: 'Deutsch', href: '/de' },
];
export type Dict = {
  dir: 'rtl'|'ltr'; defaultCur: string;
  h1: string; intro: string; cta: string;
  offersTitle: string; free: string;
  moment: string; ask: string; spark: string; bp: string;
  alsoTitle: string; tarot: string; palm: string; alsoNote: string;
  askTitle: string; steps: [string,string][]; payVia: string; refund: string;
  faqTitle: string; faq: [string,string][];
  neverTitle: string; never: string[]; disclaimer: string;
  company: string[]; whatsapp: string;
};
