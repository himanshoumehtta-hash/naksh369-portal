export type Cur = 'INR'|'USD'|'AED'|'GBP'|'EUR'|'AUD'|'SGD';
export const CURRENCIES: Cur[] = ['INR','USD','AED','GBP','EUR','AUD','SGD'];
export const PRICES: Record<Cur,{ask:string;spark:string;bp:string}> = {
  INR:{ask:'₹500',spark:'₹999',bp:'₹2,499'},
  USD:{ask:'$5',spark:'$9',bp:'$39'},
  AED:{ask:'AED 19',spark:'AED 35',bp:'AED 149'},
  GBP:{ask:'£4',spark:'£7',bp:'£32'},
  EUR:{ask:'€5',spark:'€9',bp:'€37'},
  AUD:{ask:'A$8',spark:'A$14',bp:'A$60'},
  SGD:{ask:'S$7',spark:'S$12',bp:'S$52'},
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
