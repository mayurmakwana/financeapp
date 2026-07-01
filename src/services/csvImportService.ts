import {pick} from '@react-native-documents/picker';
import {v4 as uuidv4} from 'uuid';
import RNFS from 'react-native-fs';
import {Expense, ExpenseCategory} from '../models/types';
import {parseCSVContent} from '../utils/autoCategorize';
import {autoCategorizeExpense} from '../utils/autoCategorize';

export const pickAndImportCSV = async (): Promise<
  Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>[]
> => {
  const [result] = await pick({
    type: ['text/csv', 'text/comma-separated-values', 'application/vnd.ms-excel', 'text/plain'],
  });

  const content = await RNFS.readFile(result.uri, 'utf8');
  const rows = parseCSVContent(content);

  return rows
    .filter((row): row is NonNullable<typeof row> => row !== null)
    .map(row => ({
    date: row.date,
    category: (row.category as ExpenseCategory) || autoCategorizeExpense(row.description),
    description: row.description,
    amount: row.amount,
    paymentMode: 'UPI' as const,
  }));
};

export const expensesFromCSVString = (
  content: string,
): Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>[] => {
  const rows = parseCSVContent(content).filter(
    (row): row is NonNullable<typeof row> => row !== null,
  );
  return rows.map(row => ({
    date: row.date,
    category: (row.category as ExpenseCategory) || autoCategorizeExpense(row.description),
    description: row.description,
    amount: row.amount,
    paymentMode: 'UPI' as const,
  }));
};

export const toExpenseEntities = (
  items: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>[],
): Expense[] => {
  const now = new Date().toISOString();
  return items.map(item => ({
    ...item,
    id: uuidv4(),
    createdAt: now,
    updatedAt: now,
  }));
};
