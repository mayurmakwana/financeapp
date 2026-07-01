import {BudgetCategory, ExpenseCategory, InvestmentAllocation, ProjectionInputs} from '../models/types';

export const STARTING_CORPUS = 3_378_000;
export const DAILY_LIMIT = 500;
export const MONTHLY_BUDGET_TOTAL = 18_000;
export const DEFAULT_AGE = 36;

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Housing',
  'Utilities',
  'Internet & Mobile',
  'Food & Grocery',
  'Personal Care',
  'Healthcare',
  'Transport',
  'Entertainment',
  'Education & Learning',
  'Technology',
  'Clothing',
  'Emergency Fund',
  'Investments',
  'Other',
];

export const PAYMENT_MODES = ['Cash', 'UPI', 'Card', 'Net Banking', 'Other'] as const;

export const DEFAULT_BUDGET: BudgetCategory[] = [
  {category: 'Housing', budget: 1500},
  {category: 'Utilities', budget: 2500},
  {category: 'Internet & Mobile', budget: 700},
  {category: 'Food & Grocery', budget: 7000},
  {category: 'Personal Care', budget: 200},
  {category: 'Healthcare', budget: 1200},
  {category: 'Transport', budget: 1200},
  {category: 'Entertainment', budget: 500},
  {category: 'Education & Learning', budget: 500},
  {category: 'Technology', budget: 500},
  {category: 'Clothing', budget: 300},
  {category: 'Emergency Fund', budget: 1000},
  {category: 'Investments', budget: 900},
];

export const DEFAULT_INVESTMENTS: InvestmentAllocation[] = [
  {name: 'Emergency Fund', targetPercent: 10, actualAmount: 337_800},
  {name: 'FD/Debt', targetPercent: 25, actualAmount: 844_500},
  {name: 'Index Funds', targetPercent: 40, actualAmount: 1_351_200},
  {name: 'Flexi Cap', targetPercent: 15, actualAmount: 506_700},
  {name: 'Gold', targetPercent: 10, actualAmount: 337_800},
];

export const DEFAULT_PROJECTION: ProjectionInputs = {
  currentAge: DEFAULT_AGE,
  corpus: STARTING_CORPUS,
  monthlyExpense: MONTHLY_BUDGET_TOTAL,
  expectedReturn: 10,
  inflation: 6,
};

export const STORAGE_KEY = '@financial_freedom_tracker_v1';

export const CATEGORY_COLORS: Record<string, string> = {
  Housing: '#6366F1',
  Utilities: '#8B5CF6',
  'Internet & Mobile': '#A78BFA',
  'Food & Grocery': '#F59E0B',
  'Personal Care': '#EC4899',
  Healthcare: '#EF4444',
  Transport: '#3B82F6',
  Entertainment: '#10B981',
  'Education & Learning': '#14B8A6',
  Technology: '#06B6D4',
  Clothing: '#F97316',
  'Emergency Fund': '#84CC16',
  Investments: '#22C55E',
  Other: '#94A3B8',
};
