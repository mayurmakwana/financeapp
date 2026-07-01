import {v4 as uuidv4} from 'uuid';
import {
  FinancialAccount,
  FinancialGoal,
  InvestmentHolding,
  RecurringExpense,
  SecuritySettings,
  BackupSettings,
} from './types';

export const DEFAULT_SECURITY: SecuritySettings = {
  appLockEnabled: false,
  lockMethod: 'none',
  encryptedStorage: true,
  autoLockMinutes: 5,
};

export const DEFAULT_BACKUP: BackupSettings = {
  autoBackupEnabled: false,
  autoBackupIntervalDays: 7,
  googleDriveConnected: false,
};

export const DEFAULT_ACCOUNTS: FinancialAccount[] = [
  {
    id: uuidv4(),
    name: 'HDFC Savings',
    type: 'Bank',
    balance: 250_000,
    isDefault: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    name: 'Cash Wallet',
    type: 'Cash',
    balance: 15_000,
    isDefault: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    name: 'PhonePe UPI',
    type: 'UPI',
    balance: 8_500,
    isDefault: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    name: 'SBI Credit Card',
    type: 'Credit Card',
    balance: -15_000,
    isDefault: false,
    createdAt: new Date().toISOString(),
  },
];

export const DEFAULT_RECURRING: RecurringExpense[] = [
  {
    id: uuidv4(),
    description: 'Mobile Recharge',
    amount: 399,
    category: 'Internet & Mobile',
    paymentMode: 'UPI',
    frequency: 'monthly',
    nextDueDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 5)
      .toISOString()
      .slice(0, 10),
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    description: 'Broadband Internet',
    amount: 699,
    category: 'Internet & Mobile',
    paymentMode: 'UPI',
    frequency: 'monthly',
    nextDueDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1)
      .toISOString()
      .slice(0, 10),
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    description: 'Health Insurance',
    amount: 12_000,
    category: 'Healthcare',
    paymentMode: 'Net Banking',
    frequency: 'yearly',
    nextDueDate: new Date(new Date().getFullYear() + 1, 3, 15)
      .toISOString()
      .slice(0, 10),
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    description: 'Society Maintenance',
    amount: 1_500,
    category: 'Housing',
    paymentMode: 'UPI',
    frequency: 'quarterly',
    nextDueDate: new Date(new Date().getFullYear(), new Date().getMonth() + 3, 1)
      .toISOString()
      .slice(0, 10),
    isActive: true,
    createdAt: new Date().toISOString(),
  },
];

export const DEFAULT_GOALS: FinancialGoal[] = [
  {
    id: uuidv4(),
    type: 'Emergency Fund',
    title: '6-Month Emergency Fund',
    targetAmount: 108_000,
    currentAmount: 50_000,
    targetDate: new Date(new Date().getFullYear() + 1, 11, 31)
      .toISOString()
      .slice(0, 10),
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    type: 'Corpus',
    title: 'Maintain ₹33.78L Corpus',
    targetAmount: 3_378_000,
    currentAmount: 3_378_000,
    targetDate: new Date(new Date().getFullYear() + 5, 0, 1)
      .toISOString()
      .slice(0, 10),
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    type: 'Retirement',
    title: 'Retirement at 60',
    targetAmount: 5_000_000,
    currentAmount: 3_378_000,
    targetDate: new Date(new Date().getFullYear() + 24, 0, 1)
      .toISOString()
      .slice(0, 10),
    createdAt: new Date().toISOString(),
  },
];

export const DEFAULT_HOLDINGS: InvestmentHolding[] = [
  {
    id: uuidv4(),
    name: 'SBI FD',
    assetType: 'FD',
    investmentDate: '2023-01-15',
    investedAmount: 500_000,
    currentValue: 565_000,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    name: 'Nifty 50 Index Fund',
    assetType: 'Mutual Funds',
    investmentDate: '2022-06-01',
    investedAmount: 800_000,
    currentValue: 1_120_000,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    name: 'Reliance Industries',
    assetType: 'Stocks',
    investmentDate: '2021-03-10',
    investedAmount: 200_000,
    currentValue: 285_000,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    name: 'Sovereign Gold Bond',
    assetType: 'Gold',
    investmentDate: '2020-11-20',
    investedAmount: 300_000,
    currentValue: 428_000,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
