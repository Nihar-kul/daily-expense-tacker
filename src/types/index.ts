export interface Expense {
  id: string;
  date: string;
  category: string;
  description: string;
  amount: number;
  currency: string;
}

export interface Currency {
  symbol: string;
  name: string;
  flag: string;
  locale: string;
}

export interface Currencies {
  [key: string]: Currency;
}

export interface SummaryData {
  today: number;
  month: number;
  year: number;
}

export interface Category {
  value: string;
  icon: string;
  color: string;
}

export interface PieChartData {
  name: string;
  value: number;
  color: string;
}

export interface SummaryCard {
  label: string;
  value: number;
  color: string;
  icon: string;
  trend: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
} 