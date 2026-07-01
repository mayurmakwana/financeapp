import {
  format,
  parseISO,
  startOfDay,
  startOfWeek,
  startOfMonth,
  startOfYear,
  endOfDay,
  endOfMonth,
  isWithinInterval,
  subMonths,
} from 'date-fns';

export const toISODate = (date: Date = new Date()): string =>
  format(date, 'yyyy-MM-dd');

export const formatDisplayDate = (dateStr: string): string => {
  try {
    return format(parseISO(dateStr), 'dd MMM yyyy');
  } catch {
    return dateStr;
  }
};

export const formatMonthYear = (dateStr: string): string => {
  try {
    return format(parseISO(dateStr), 'MMM yyyy');
  } catch {
    return dateStr;
  }
};

export const getTodayRange = () => {
  const now = new Date();
  return {start: startOfDay(now), end: endOfDay(now)};
};

export const getWeekRange = () => {
  const now = new Date();
  return {start: startOfWeek(now, {weekStartsOn: 1}), end: endOfDay(now)};
};

export const getMonthRange = (date = new Date()) => ({
  start: startOfMonth(date),
  end: endOfMonth(date),
});

export const getYearRange = () => {
  const now = new Date();
  return {start: startOfYear(now), end: endOfDay(now)};
};

export const isDateInRange = (
  dateStr: string,
  start: Date,
  end: Date,
): boolean => {
  try {
    const date = parseISO(dateStr);
    return isWithinInterval(date, {start, end});
  } catch {
    return false;
  }
};

export const getLastNMonths = (n: number): string[] => {
  const months: string[] = [];
  const now = new Date();
  for (let i = n - 1; i >= 0; i--) {
    months.push(format(subMonths(now, i), 'yyyy-MM'));
  }
  return months;
};
