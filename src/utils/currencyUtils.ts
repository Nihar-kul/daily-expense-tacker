import { Currencies } from '../types';

export const currencies: Currencies = {
  USD: { symbol: '$', name: 'US Dollar', flag: '🇺🇸', locale: 'en-US' },
  EUR: { symbol: '€', name: 'Euro', flag: '🇪🇺', locale: 'de-DE' },
  GBP: { symbol: '£', name: 'British Pound', flag: '🇬🇧', locale: 'en-GB' },
  JPY: { symbol: '¥', name: 'Japanese Yen', flag: '🇯🇵', locale: 'ja-JP' },
  CAD: { symbol: 'C$', name: 'Canadian Dollar', flag: '🇨🇦', locale: 'en-CA' },
  AUD: { symbol: 'A$', name: 'Australian Dollar', flag: '🇦🇺', locale: 'en-AU' },
  CHF: { symbol: 'CHF', name: 'Swiss Franc', flag: '🇨🇭', locale: 'de-CH' },
  CNY: { symbol: '¥', name: 'Chinese Yuan', flag: '🇨🇳', locale: 'zh-CN' },
  INR: { symbol: '₹', name: 'Indian Rupee', flag: '🇮🇳', locale: 'en-IN' },
  BRL: { symbol: 'R$', name: 'Brazilian Real', flag: '🇧🇷', locale: 'pt-BR' }
};

export const formatCurrency = (amount: number, currencyCode: string = 'USD'): string => {
  try {
    const currency = currencies[currencyCode];
    if (!currency) {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
      }).format(amount);
    }

    return new Intl.NumberFormat(currency.locale, {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  } catch (error) {
    console.error('Error formatting currency:', error);
    return `${currencyCode} ${amount.toFixed(2)}`;
  }
};

export const getCurrencySymbol = (currencyCode: string = 'USD'): string => {
  return currencies[currencyCode]?.symbol || '$';
};

export const getCurrencyName = (currencyCode: string = 'USD'): string => {
  return currencies[currencyCode]?.name || 'US Dollar';
};

export const getCurrencyFlag = (currencyCode: string = 'USD'): string => {
  return currencies[currencyCode]?.flag || '🇺🇸';
};

// Simple conversion rates (in a real app, you'd fetch these from an API)
export const conversionRates: { [key: string]: number } = {
  USD: 1,
  EUR: 0.85,
  GBP: 0.73,
  JPY: 110.5,
  CAD: 1.25,
  AUD: 1.35,
  CHF: 0.92,
  CNY: 6.45,
  INR: 74.5,
  BRL: 5.25
};

export const convertCurrency = (amount: number, fromCurrency: string, toCurrency: string): number => {
  try {
    if (fromCurrency === toCurrency) return amount;
    
    const fromRate = conversionRates[fromCurrency] || 1;
    const toRate = conversionRates[toCurrency] || 1;
    
    // Convert to USD first, then to target currency
    const usdAmount = amount / fromRate;
    return usdAmount * toRate;
  } catch (error) {
    console.error('Error converting currency:', error);
    return amount;
  }
};

// Utility function to validate currency code
export const isValidCurrencyCode = (currencyCode: string): boolean => {
  return currencyCode in currencies;
};

// Utility function to get all available currencies
export const getAvailableCurrencies = (): string[] => {
  return Object.keys(currencies);
};

// Utility function to format amount with proper decimal places
export const formatAmount = (amount: number, currencyCode: string = 'USD'): string => {
  try {
    const currency = currencies[currencyCode];
    if (!currency) {
      return amount.toFixed(2);
    }

    // Some currencies don't use decimal places
    const decimalPlaces = currencyCode === 'JPY' ? 0 : 2;
    return amount.toFixed(decimalPlaces);
  } catch (error) {
    console.error('Error formatting amount:', error);
    return amount.toFixed(2);
  }
};

// Utility function to parse amount from string
export const parseAmount = (amountString: string): number => {
  try {
    const cleaned = amountString.replace(/[^\d.-]/g, '');
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? 0 : parsed;
  } catch (error) {
    console.error('Error parsing amount:', error);
    return 0;
  }
}; 