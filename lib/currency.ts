export type Cur = 'INR'|'USD'|'AED'|'GBP'|'EUR'|'AUD'|'SGD';
export const CURRENCIES: Cur[] = ['INR','USD','AED','GBP','EUR','AUD','SGD'];
export const PRICES: Record<Cur,{ask:string;spark:string;bp:string}> = {
  INR:{ask:'₹199',spark:'₹499',bp:'₹1,499'},
  USD:{ask:'$2.49',spark:'$6.99',bp:'$18.99'},
  AED:{ask:'AED 9',spark:'AED 25',bp:'AED 69'},
  GBP:{ask:'£1.99',spark:'£5.49',bp:'£14.99'},
  EUR:{ask:'€2.29',spark:'€6.49',bp:'€17.99'},
  AUD:{ask:'A$3.99',spark:'A$10.99',bp:'A$28.99'},
  SGD:{ask:'S$3.29',spark:'S$8.99',bp:'S$24.99'},
};
const EURO_REGIONS = ['AT','BE','HR','CY','EE','FI','FR','DE','GR','IE','IT','LV','LT','LU','MT','NL','PT','SK','SI','ES'];
export function detectCurrency(): Cur {
  try {
    const saved = localStorage.getItem('naksh_cur') as Cur | null;
    if (saved && CURRENCIES.includes(saved)) return saved;
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') return 'INR';
    if (tz === 'Asia/Dubai') return 'AED';
    if (tz === 'Asia/Singapore') return 'SGD';
    if (tz.startsWith('Australia/')) return 'AUD';
    if (tz === 'Europe/London') return 'GBP';
    const region = (navigator.language.split('-')[1] || '').toUpperCase();
    if (tz.startsWith('Europe/') && (EURO_REGIONS.includes(region) || !region)) return 'EUR';
    if (EURO_REGIONS.includes(region)) return 'EUR';
  } catch {}
  return 'USD';
}
export function saveCurrency(c: Cur) { try { localStorage.setItem('naksh_cur', c); } catch {} }
