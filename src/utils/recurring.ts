import {addMonths, addYears, format, parseISO} from 'date-fns';
import {RecurringFrequency} from '../models/types';

export const getNextDueDate = (
  current: string,
  frequency: RecurringFrequency,
): string => {
  const date = parseISO(current);
  switch (frequency) {
    case 'monthly':
      return format(addMonths(date, 1), 'yyyy-MM-dd');
    case 'quarterly':
      return format(addMonths(date, 3), 'yyyy-MM-dd');
    case 'yearly':
      return format(addYears(date, 1), 'yyyy-MM-dd');
  }
};

export const isDueToday = (dueDate: string): boolean => {
  const today = format(new Date(), 'yyyy-MM-dd');
  return dueDate <= today;
};
