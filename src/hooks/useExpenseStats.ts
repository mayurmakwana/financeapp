import {useMemo} from 'react';
import {useAppSelector} from '../redux/hooks';
import {
  getDailyBudget,
  getMonthExpenses,
  getRemainingBudget,
  getTodayExpenses,
  getWeekExpenses,
  getYearExpenses,
  sumExpenses,
  getBudgetUsedPercent,
} from '../utils/calculations';
import {MONTHLY_BUDGET_TOTAL} from '../utils/constants';

export const useExpenseStats = () => {
  const expenses = useAppSelector(s => s.expenses.items);

  return useMemo(() => {
    const today = getTodayExpenses(expenses);
    const week = getWeekExpenses(expenses);
    const month = getMonthExpenses(expenses);
    const year = getYearExpenses(expenses);

    const todayTotal = sumExpenses(today);
    const weekTotal = sumExpenses(week);
    const monthTotal = sumExpenses(month);
    const yearTotal = sumExpenses(year);

    const budget = MONTHLY_BUDGET_TOTAL;
    const dailyBudget = getDailyBudget(budget);
    const remaining = getRemainingBudget(budget, monthTotal);
    const usedPercent = getBudgetUsedPercent(monthTotal, budget);

    return {
      todayTotal,
      weekTotal,
      monthTotal,
      yearTotal,
      monthlyBudget: budget,
      dailyBudget,
      remaining,
      usedPercent,
    };
  }, [expenses]);
};
