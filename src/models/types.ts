export type ExpenseCategory =
  | 'Housing'
  | 'Utilities'
  | 'Internet & Mobile'
  | 'Food & Grocery'
  | 'Personal Care'
  | 'Healthcare'
  | 'Transport'
  | 'Entertainment'
  | 'Education & Learning'
  | 'Technology'
  | 'Clothing'
  | 'Emergency Fund'
  | 'Investments'
  | 'Other';

export type PaymentMode = 'Cash' | 'UPI' | 'Card' | 'Net Banking' | 'Other';

export interface Expense {
  id: string;
  date: string;
  category: ExpenseCategory;
  description: string;
  amount: number;
  paymentMode: PaymentMode;
  accountId?: string;
  notes?: string;
  recurringId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BudgetCategory {
  category: ExpenseCategory;
  budget: number;
}

export interface CorpusBreakdown {
  fd: number;
  mutualFunds: number;
  stocks: number;
  cash: number;
  gold: number;
  debtFunds: number;
}

export interface InvestmentAllocation {
  name: string;
  targetPercent: number;
  actualAmount: number;
}

export interface NetWorthAssets {
  bankBalance: number;
  fd: number;
  mutualFunds: number;
  stocks: number;
  gold: number;
  cash: number;
}

export interface NetWorthLiabilities {
  loan: number;
  creditCard: number;
  otherDebt: number;
}

export interface NetWorth {
  assets: NetWorthAssets;
  liabilities: NetWorthLiabilities;
}

export interface ProjectionInputs {
  currentAge: number;
  corpus: number;
  monthlyExpense: number;
  expectedReturn: number;
  inflation: number;
}

export interface ProjectionMilestone {
  age: number;
  corpus: number;
  yearsRemaining: number;
}

export type SurvivalScore = 'green' | 'yellow' | 'red';

export interface DailyViolation {
  id: string;
  date: string;
  amount: number;
  limit: number;
  timestamp: string;
}

export type ThemeMode = 'light' | 'dark' | 'system';

export type ReportPeriod = 'daily' | 'monthly' | 'yearly';
export type ExportFormat = 'pdf' | 'excel' | 'csv';

// --- Advanced feature types ---

export type AccountType = 'Cash' | 'Bank' | 'UPI' | 'Credit Card' | 'Wallet';

export interface FinancialAccount {
  id: string;
  name: string;
  type: AccountType;
  balance: number;
  isDefault: boolean;
  createdAt: string;
}

export type RecurringFrequency = 'monthly' | 'quarterly' | 'yearly';

export interface RecurringExpense {
  id: string;
  description: string;
  amount: number;
  category: ExpenseCategory;
  paymentMode: PaymentMode;
  accountId?: string;
  frequency: RecurringFrequency;
  nextDueDate: string;
  lastProcessedDate?: string;
  isActive: boolean;
  createdAt: string;
}

export type GoalType =
  | 'Emergency Fund'
  | 'Corpus'
  | 'Retirement'
  | 'House'
  | 'Vehicle';

export interface FinancialGoal {
  id: string;
  type: GoalType;
  title: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  createdAt: string;
}

export type AssetType =
  | 'FD'
  | 'Mutual Funds'
  | 'Stocks'
  | 'Gold'
  | 'Bonds'
  | 'Debt Funds';

export interface InvestmentHolding {
  id: string;
  name: string;
  assetType: AssetType;
  investmentDate: string;
  investedAmount: number;
  currentValue: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SWPInputs {
  corpus: number;
  expectedReturn: number;
  inflation: number;
  monthlyWithdrawal: number;
  currentAge: number;
}

export interface SWPResult {
  corpusAt60: number;
  corpusAt70: number;
  exhaustionDate: string | null;
  safeWithdrawalRate: number;
  monthlySustainable: number;
}

export interface AIAnalysisResult {
  survivalScore: number;
  financialHealthScore: number;
  retirementReadinessScore: number;
  savingsRate: number;
  recommendations: AIRecommendation[];
  insights: string[];
}

export interface AIRecommendation {
  id: string;
  type: 'reduce_expense' | 'increase_investment' | 'rebalance' | 'emergency_fund' | 'general';
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
}

export type LockMethod = 'none' | 'pin' | 'biometric' | 'both';

export interface SecuritySettings {
  appLockEnabled: boolean;
  lockMethod: LockMethod;
  pinHash?: string;
  encryptedStorage: boolean;
  autoLockMinutes: number;
}

export interface BackupSettings {
  autoBackupEnabled: boolean;
  autoBackupIntervalDays: number;
  lastGoogleDriveBackupAt?: string;
  googleDriveConnected: boolean;
}

export interface AppSettings {
  theme: ThemeMode;
  currency: 'INR';
  dailyLimit: number;
  notificationsEnabled: boolean;
  dailyReminderTime: string;
  monthlyReminderDay: number;
  investmentReminderDay: number;
  security: SecuritySettings;
  backup: BackupSettings;
  whatsappNotificationsEnabled: boolean;
}

export interface AppState {
  expenses: Expense[];
  budget: BudgetCategory[];
  corpus: CorpusBreakdown;
  investments: InvestmentAllocation[];
  holdings: InvestmentHolding[];
  netWorth: NetWorth;
  projection: ProjectionInputs;
  violations: DailyViolation[];
  settings: AppSettings;
  accounts: FinancialAccount[];
  recurringExpenses: RecurringExpense[];
  goals: FinancialGoal[];
  lastBackupAt?: string;
}

export type PdfReportType =
  | 'daily'
  | 'monthly'
  | 'yearly'
  | 'networth'
  | 'investment'
  | 'retirement';
