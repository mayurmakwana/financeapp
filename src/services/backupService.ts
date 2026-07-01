import {AppState} from '../models/types';
import {exportBackup, importBackup, persistStore} from '../database/persistence';
import {shareBackup} from './exportService';

export const createBackup = async (state: AppState): Promise<void> => {
  const json = exportBackup(state);
  await shareBackup(json);
};

export const restoreBackup = async (json: string): Promise<AppState> => {
  const state = importBackup(json);
  persistStore(state);
  return state;
};
