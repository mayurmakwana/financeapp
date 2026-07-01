import {useEffect, useState} from 'react';
import {useAppDispatch} from '../redux/hooks';
import {hydrateStore} from '../database/persistence';
import {setExpenses} from '../redux/slices/expenseSlice';
import {setBudget} from '../redux/slices/budgetSlice';
import {setCorpus} from '../redux/slices/corpusSlice';
import {setInvestments} from '../redux/slices/investmentSlice';
import {setHoldings} from '../redux/slices/holdingsSlice';
import {setNetWorth} from '../redux/slices/netWorthSlice';
import {setProjection} from '../redux/slices/projectionSlice';
import {setViolations} from '../redux/slices/violationSlice';
import {setSettings, updateBackup} from '../redux/slices/settingsSlice';
import {setAccounts} from '../redux/slices/accountsSlice';
import {setRecurringExpenses} from '../redux/slices/recurringSlice';
import {setGoals} from '../redux/slices/goalsSlice';
import {
  initNotifications,
  scheduleDailyReminder,
  scheduleMonthlyReminder,
  scheduleInvestmentReminder,
} from '../services/notificationService';
import {processRecurringExpenses} from '../services/recurringService';
import {
  uploadBackupToDrive,
  shouldAutoBackup,
  configureGoogleDrive,
} from '../services/googleDriveService';

export const useHydration = () => {
  const dispatch = useAppDispatch();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const state = await hydrateStore();
        dispatch(setExpenses(state.expenses));
        dispatch(setBudget(state.budget));
        dispatch(setCorpus(state.corpus));
        dispatch(setInvestments(state.investments));
        dispatch(setHoldings(state.holdings));
        dispatch(setNetWorth(state.netWorth));
        dispatch(setProjection(state.projection));
        dispatch(setViolations(state.violations));
        dispatch(setSettings(state.settings));
        dispatch(setAccounts(state.accounts));
        dispatch(setRecurringExpenses(state.recurringExpenses));
        dispatch(setGoals(state.goals));

        processRecurringExpenses(state.recurringExpenses, dispatch);

        if (state.settings.notificationsEnabled) {
          await initNotifications();
          await scheduleDailyReminder(state.settings.dailyReminderTime);
          await scheduleMonthlyReminder(state.settings.monthlyReminderDay);
          await scheduleInvestmentReminder(state.settings.investmentReminderDay);
        }

        configureGoogleDrive();
        if (
          state.settings.backup?.autoBackupEnabled &&
          state.settings.backup?.googleDriveConnected &&
          shouldAutoBackup(
            state.settings.backup.lastGoogleDriveBackupAt,
            state.settings.backup.autoBackupIntervalDays,
          )
        ) {
          try {
            await uploadBackupToDrive(state);
            dispatch(
              updateBackup({
                lastGoogleDriveBackupAt: new Date().toISOString(),
              }),
            );
          } catch {
            // Auto backup failed silently
          }
        }
      } catch {
        // Use defaults from slices
      } finally {
        setIsReady(true);
      }
    };
    load();
  }, [dispatch]);

  return isReady;
};
