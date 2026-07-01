import {ExpenseCategory} from '../models/types';

const KEYWORD_MAP: Record<string, ExpenseCategory> = {
  rent: 'Housing',
  housing: 'Housing',
  maintenance: 'Housing',
  electricity: 'Utilities',
  gas: 'Utilities',
  water: 'Utilities',
  utility: 'Utilities',
  mobile: 'Internet & Mobile',
  internet: 'Internet & Mobile',
  recharge: 'Internet & Mobile',
  broadband: 'Internet & Mobile',
  grocery: 'Food & Grocery',
  food: 'Food & Grocery',
  restaurant: 'Food & Grocery',
  milk: 'Food & Grocery',
  vegetable: 'Food & Grocery',
  salon: 'Personal Care',
  haircut: 'Personal Care',
  medicine: 'Healthcare',
  doctor: 'Healthcare',
  hospital: 'Healthcare',
  insurance: 'Healthcare',
  fuel: 'Transport',
  petrol: 'Transport',
  uber: 'Transport',
  ola: 'Transport',
  auto: 'Transport',
  bus: 'Transport',
  movie: 'Entertainment',
  netflix: 'Entertainment',
  ott: 'Entertainment',
  course: 'Education & Learning',
  book: 'Education & Learning',
  laptop: 'Technology',
  phone: 'Technology',
  amazon: 'Technology',
  shirt: 'Clothing',
  clothing: 'Clothing',
  sip: 'Investments',
  mutual: 'Investments',
  stock: 'Investments',
  fd: 'Investments',
  emergency: 'Emergency Fund',
  savings: 'Emergency Fund',
};

export const autoCategorizeExpense = (
  description: string,
): ExpenseCategory => {
  const lower = description.toLowerCase();
  for (const [keyword, category] of Object.entries(KEYWORD_MAP)) {
    if (lower.includes(keyword)) {
      return category;
    }
  }
  return 'Other';
};

export const parseCSVRow = (
  row: string,
): {date: string; description: string; amount: number; category?: string} | null => {
  const parts = row.split(/[,;\t]/).map(p => p.trim().replace(/^"|"$/g, ''));
  if (parts.length < 3) {
    return null;
  }

  let date = parts[0];
  let description = parts[1];
  let amountStr = parts[2];
  let category = parts[3];

  if (parts.length >= 4 && !isNaN(parseFloat(parts[parts.length - 1]))) {
    amountStr = parts[parts.length - 1];
    description = parts.slice(1, -1).join(' ');
  }

  const amount = parseFloat(amountStr.replace(/[^0-9.-]/g, ''));
  if (!amount || isNaN(amount)) {
    return null;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    const d = new Date(date);
    if (!isNaN(d.getTime())) {
      date = d.toISOString().slice(0, 10);
    } else {
      date = new Date().toISOString().slice(0, 10);
    }
  }

  return {date, description, amount: Math.abs(amount), category};
};

export const parseCSVContent = (content: string): ReturnType<typeof parseCSVRow>[] => {
  const lines = content.split(/\r?\n/).filter(l => l.trim());
  const dataLines = lines[0]?.toLowerCase().includes('date') ? lines.slice(1) : lines;
  return dataLines.map(parseCSVRow).filter((r): r is NonNullable<typeof r> => r !== null);
};
