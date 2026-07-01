import {CorpusBreakdown, Expense, InvestmentAllocation, NetWorth} from '../models/types';
import {MONTHLY_BUDGET_TOTAL, STARTING_CORPUS} from './constants';
import {getMonthRange, getTodayRange, getWeekRange, getYearRange, isDateInRange} from './date';

export const sumExpenses = (expenses: Expense[]): number =>
  expenses.reduce((sum, e) => sum + e.amount, 0);

export const filterExpensesByRange = (
  expenses: Expense[],
  start: Date,
  end: Date,
): Expense[] => expenses.filter(e => isDateInRange(e.date, start, end));

export const getTodayExpenses = (expenses: Expense[]): Expense[] => {
  const {start, end} = getTodayRange();
  return filterExpensesByRange(expenses, start, end);
};

export const getWeekExpenses = (expenses: Expense[]): Expense[] => {
  const {start, end} = getWeekRange();
  return filterExpensesByRange(expenses, start, end);
};

export const getMonthExpenses = (expenses: Expense[], date = new Date()): Expense[] => {
  const {start, end} = getMonthRange(date);
  return filterExpensesByRange(expenses, start, end);
};

export const getYearExpenses = (expenses: Expense[]): Expense[] => {
  const {start, end} = getYearRange();
  return filterExpensesByRange(expenses, start, end);
};

export const getDailyBudget = (monthlyBudget = MONTHLY_BUDGET_TOTAL): number =>
  Math.round(monthlyBudget / 30);

export const getBudgetUsedPercent = (
  actual: number,
  budget: number,
): number => (budget > 0 ? (actual / budget) * 100 : 0);

export const getRemainingBudget = (budget: number, actual: number): number =>
  budget - actual;

export const getTotalCorpus = (corpus: CorpusBreakdown): number =>
  corpus.fd +
  corpus.mutualFunds +
  corpus.stocks +
  corpus.cash +
  corpus.gold +
  corpus.debtFunds;

export const getCorpusGrowthPercent = (
  current: number,
  starting = STARTING_CORPUS,
): number => (starting > 0 ? ((current - starting) / starting) * 100 : 0);

export const getCorpusChange = (
  current: number,
  starting = STARTING_CORPUS,
): number => current - starting;

export const getTotalAssets = (netWorth: NetWorth): number => {
  const {assets} = netWorth;
  return (
    assets.bankBalance +
    assets.fd +
    assets.mutualFunds +
    assets.stocks +
    assets.gold +
    assets.cash
  );
};

export const getTotalLiabilities = (netWorth: NetWorth): number => {
  const {liabilities} = netWorth;
  return liabilities.loan + liabilities.creditCard + liabilities.otherDebt;
};

export const getNetWorth = (netWorth: NetWorth): number =>
  getTotalAssets(netWorth) - getTotalLiabilities(netWorth);

export const getExpensesByCategory = (
  expenses: Expense[],
): Record<string, number> => {
  const map: Record<string, number> = {};
  expenses.forEach(e => {
    map[e.category] = (map[e.category] || 0) + e.amount;
  });
  return map;
};

export const getMonthlyTrend = (
  expenses: Expense[],
  months: string[],
): {month: string; amount: number}[] =>
  months.map(month => {
    const [year, mon] = month.split('-').map(Number);
    const monthExpenses = expenses.filter(e => {
      const [y, m] = e.date.split('-').map(Number);
      return y === year && m === mon;
    });
    return {month, amount: sumExpenses(monthExpenses)};
  });

export const getInvestmentTotal = (investments: InvestmentAllocation[]): number =>
  investments.reduce((sum, i) => sum + i.actualAmount, 0);

export const getRebalancingSuggestions = (
  investments: InvestmentAllocation[],
  totalCorpus: number,
): {name: string; difference: number; action: 'increase' | 'decrease' | 'ok'}[] =>
  investments.map(inv => {
    const targetAmount = (inv.targetPercent / 100) * totalCorpus;
    const difference = targetAmount - inv.actualAmount;
    let action: 'increase' | 'decrease' | 'ok' = 'ok';
    if (Math.abs(difference) > totalCorpus * 0.02) {
      action = difference > 0 ? 'increase' : 'decrease';
    }
    return {name: inv.name, difference, action};
  });
