import {AppState} from '../models/types';
import {getInitialState} from '../models/sampleData';
import {loadAppState, saveAppState} from './storage';
import {
  DEFAULT_ACCOUNTS,
  DEFAULT_GOALS,
  DEFAULT_HOLDINGS,
  DEFAULT_RECURRING,
  DEFAULT_SECURITY,
  DEFAULT_BACKUP,
} from '../models/advancedSampleData';

let saveTimeout: ReturnType<typeof setTimeout> | null = null;

const migrateState = (parsed: Partial<AppState>): AppState => {
  const defaults = getInitialState();
  return {
    ...defaults,
    ...parsed,
    settings: {
      ...defaults.settings,
      ...parsed.settings,
      security: {...DEFAULT_SECURITY, ...parsed.settings?.security},
      backup: {...DEFAULT_BACKUP, ...parsed.settings?.backup},
    },
    holdings: parsed.holdings ?? DEFAULT_HOLDINGS,
    accounts: parsed.accounts ?? DEFAULT_ACCOUNTS,
    recurringExpenses: parsed.recurringExpenses ?? DEFAULT_RECURRING,
    goals: parsed.goals ?? DEFAULT_GOALS,
  };
};

export const hydrateStore = async (): Promise<AppState> => {
  const saved = await loadAppState();
  return saved ? migrateState(saved) : getInitialState();
};

export const persistStore = (state: AppState): void => {
  if (saveTimeout) {
    clearTimeout(saveTimeout);
  }
  saveTimeout = setTimeout(() => {
    saveAppState(state).catch(() => {});
  }, 500);
};

export const exportBackup = (state: AppState): string =>
  JSON.stringify(state, null, 2);

export const importBackup = (json: string): AppState => {
  const parsed = JSON.parse(json) as Partial<AppState>;
  if (!parsed.expenses || !parsed.budget || !parsed.settings) {
    throw new Error('Invalid backup file');
  }
  return migrateState(parsed);
};
