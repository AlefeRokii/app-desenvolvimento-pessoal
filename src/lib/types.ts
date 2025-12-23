// Tipos do App de Desenvolvimento Pessoal

export interface Transaction {
  id: string;
  type: 'entrada' | 'saida';
  category: string;
  amount: number;
  description: string;
  date: Date;
}

export interface MonthlyBudget {
  month: string;
  income: number;
  expenses: number;
  balance: number;
  transactions: Transaction[];
}

export interface SpreadsheetCell {
  value: string | number;
  formula?: string;
}

export interface Spreadsheet {
  id: string;
  name: string;
  createdAt: Date;
  data: SpreadsheetCell[][];
}

export interface DiaryEntry {
  id: string;
  title: string;
  content: string;
  date: Date;
  mood?: 'feliz' | 'neutro' | 'triste' | 'ansioso' | 'motivado';
  tags?: string[];
  isFavorite?: boolean;
  audioUrl?: string;
}

export type NavItem = {
  title: string;
  href: string;
  icon: string;
  description: string;
}
