import {useEffect} from 'react';
import {useAppDispatch, useAppSelector} from '../redux/hooks';
import {addViolation} from '../redux/slices/violationSlice';
import {showDailyLimitAlert} from '../services/notificationService';
import {getTodayExpenses, sumExpenses} from '../utils/calculations';
import {toISODate} from '../utils/date';

export const useDailyLimit = () => {
  const dispatch = useAppDispatch();
  const expenses = useAppSelector(s => s.expenses.items);
  const dailyLimit = useAppSelector(s => s.settings.dailyLimit);
  const notificationsEnabled = useAppSelector(s => s.settings.notificationsEnabled);
  const violations = useAppSelector(s => s.violations.items);

  const todayTotal = sumExpenses(getTodayExpenses(expenses));
  const isExceeded = todayTotal > dailyLimit;
  const today = toISODate();
  const hasViolationToday = violations.some(v => v.date === today);

  useEffect(() => {
    if (isExceeded && !hasViolationToday) {
      dispatch(
        addViolation({date: today, amount: todayTotal, limit: dailyLimit}),
      );
      if (notificationsEnabled) {
        showDailyLimitAlert(todayTotal, dailyLimit).catch(() => {});
      }
    }
  }, [
    isExceeded,
    hasViolationToday,
    todayTotal,
    dailyLimit,
    dispatch,
    today,
    notificationsEnabled,
  ]);

  return {todayTotal, dailyLimit, isExceeded};
};
