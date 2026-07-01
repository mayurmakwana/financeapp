import {AppDispatch} from '../redux/store';
import {addExpense} from '../redux/slices/expenseSlice';
import {markRecurringProcessed} from '../redux/slices/recurringSlice';
import {RecurringExpense} from '../models/types';
import {getNextDueDate, isDueToday} from '../utils/recurring';

export const processRecurringExpenses = (
  recurring: RecurringExpense[],
  dispatch: AppDispatch,
): number => {
  let processed = 0;
  const today = new Date().toISOString().slice(0, 10);

  recurring
    .filter(r => r.isActive && isDueToday(r.nextDueDate))
    .forEach(r => {
      dispatch(
        addExpense({
          date: today,
          category: r.category,
          description: `${r.description} (Auto)`,
          amount: r.amount,
          paymentMode: r.paymentMode,
          accountId: r.accountId,
          recurringId: r.id,
        }),
      );
      dispatch(
        markRecurringProcessed({
          id: r.id,
          nextDueDate: getNextDueDate(r.nextDueDate, r.frequency),
          lastProcessedDate: today,
        }),
      );
      processed++;
    });

  return processed;
};
