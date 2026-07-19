export interface CurrencyConfig {
  code: 'INR' | 'USD' | 'EUR' | 'GBP';
  symbol: string;
  exchangeRateFromINR: number;
  locale: string;
}

export const CURRENCIES: Record<string, CurrencyConfig> = {
  INR: { code: 'INR', symbol: '₹', exchangeRateFromINR: 1, locale: 'en-IN' },
  USD: { code: 'USD', symbol: '$', exchangeRateFromINR: 0.012, locale: 'en-US' },
  EUR: { code: 'EUR', symbol: '€', exchangeRateFromINR: 0.011, locale: 'de-DE' },
  GBP: { code: 'GBP', symbol: '£', exchangeRateFromINR: 0.0094, locale: 'en-GB' },
};

export interface RegionConfig {
  id: string;
  name: string;
  defaultCurrency: 'INR' | 'USD' | 'EUR' | 'GBP';
  taxRatePercent: number;
}

export const REGIONS: RegionConfig[] = [
  { id: 'in', name: 'India & South Asia', defaultCurrency: 'INR', taxRatePercent: 12 },
  { id: 'us', name: 'United States & North America', defaultCurrency: 'USD', taxRatePercent: 8 },
  { id: 'eu', name: 'European Union', defaultCurrency: 'EUR', taxRatePercent: 19 },
  { id: 'uk', name: 'United Kingdom', defaultCurrency: 'GBP', taxRatePercent: 20 },
];

export function convertAndFormatPrice(priceInINR: number, targetCurrencyCode: string = 'INR'): string {
  const config = CURRENCIES[targetCurrencyCode] || CURRENCIES.INR;
  const converted = priceInINR * config.exchangeRateFromINR;

  return new Intl.NumberFormat(config.locale, {
    style: 'currency',
    currency: config.code,
    maximumFractionDigits: config.code === 'INR' ? 0 : 2,
  }).format(converted);
}
