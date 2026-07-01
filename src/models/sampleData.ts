import {v4 as uuidv4} from 'uuid';
import {subDays, format} from 'date-fns';
import {
  AppState,
  CorpusBreakdown,
  Expense,
  NetWorth,
} from '../models/types';
import {
  DEFAULT_BUDGET,
  DEFAULT_INVESTMENTS,
  DEFAULT_PROJECTION,
  STARTING_CORPUS,
} from '../utils/constants';
import {
  DEFAULT_ACCOUNTS,
  DEFAULT_GOALS,
  DEFAULT_HOLDINGS,
  DEFAULT_RECURRING,
  DEFAULT_SECURITY,
  DEFAULT_BACKUP,
} from './advancedSampleData';

const createExpense = (
  daysAgo: number,
  category: Expense['category'],
  description: string,
  amount: number,
  paymentMode: Expense['paymentMode'] = 'UPI',
): Expense => {
  const date = format(subDays(new Date(), daysAgo), 'yyyy-MM-dd');
  const now = new Date().toISOString();
  return {
    id: uuidv4(),
    date,
    category,
    description,
    amount,
    paymentMode,
    createdAt: now,
    updatedAt: now,
  };
};

export const sampleExpenses: Expense[] = [
  createExpense(0, 'Food & Grocery', 'Vegetables & milk', 280),
  createExpense(0, 'Transport', 'Auto to market', 120),
  createExpense(1, 'Food & Grocery', 'Weekly groceries', 1850),
  createExpense(1, 'Utilities', 'Electricity bill', 890),
  createExpense(2, 'Healthcare', 'Medicines', 450),
  createExpense(3, 'Entertainment', 'OTT subscription', 299),
  createExpense(4, 'Internet & Mobile', 'Mobile recharge', 399),
  createExpense(5, 'Housing', 'Society maintenance', 1200),
  createExpense(6, 'Transport', 'Fuel', 800),
  createExpense(7, 'Food & Grocery', 'Restaurant dinner', 650),
  createExpense(8, 'Personal Care', 'Haircut', 200),
  createExpense(10, 'Technology', 'USB cable', 350),
  createExpense(12, 'Education & Learning', 'Online course', 499),
  createExpense(15, 'Clothing', 'Shirt', 899),
  createExpense(18, 'Investments', 'SIP', 5000),
  createExpense(20, 'Emergency Fund', 'Transfer to savings', 2000),
  createExpense(25, 'Food & Grocery', 'Monthly staples', 3200),
  createExpense(28, 'Healthcare', 'Doctor visit', 600),
  createExpense(30, 'Utilities', 'Gas cylinder', 1050),
  createExpense(35, 'Entertainment', 'Movie tickets', 480),
  createExpense(40, 'Transport', 'Bus pass', 1100),
  createExpense(45, 'Food & Grocery', 'Fruits', 420),
  createExpense(50, 'Other', 'Gift', 750),
  createExpense(55, 'Housing', 'Rent share', 1500),
  createExpense(60, 'Technology', 'Phone case', 299),
];

export const defaultCorpus: CorpusBreakdown = {
  fd: 800_000,
  mutualFunds: 1_200_000,
  stocks: 450_000,
  cash: 150_000,
  gold: 428_000,
  debtFunds: 350_000,
};

export const defaultNetWorth: NetWorth = {
  assets: {
    bankBalance: 250_000,
    fd: 800_000,
    mutualFunds: 1_200_000,
    stocks: 450_000,
    gold: 428_000,
    cash: 150_000,
  },
  liabilities: {
    loan: 0,
    creditCard: 15_000,
    otherDebt: 0,
  },
};

export const getInitialState = (): AppState => ({
  expenses: sampleExpenses,
  budget: DEFAULT_BUDGET,
  corpus: defaultCorpus,
  investments: DEFAULT_INVESTMENTS,
  holdings: DEFAULT_HOLDINGS,
  netWorth: defaultNetWorth,
  projection: DEFAULT_PROJECTION,
  violations: [],
  accounts: DEFAULT_ACCOUNTS,
  recurringExpenses: DEFAULT_RECURRING,
  goals: DEFAULT_GOALS,
  settings: {
    theme: 'system',
    currency: 'INR',
    dailyLimit: 500,
    notificationsEnabled: true,
    dailyReminderTime: '21:00',
    monthlyReminderDay: 1,
    investmentReminderDay: 15,
    security: DEFAULT_SECURITY,
    backup: DEFAULT_BACKUP,
    whatsappNotificationsEnabled: false,
  },
});

export const STARTING_CORPUS_VALUE = STARTING_CORPUS;
