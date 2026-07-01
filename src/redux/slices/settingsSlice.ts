import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  AppSettings,
  ThemeMode,
  SecuritySettings,
  BackupSettings,
} from '../../models/types';
import {DEFAULT_SECURITY, DEFAULT_BACKUP} from '../../models/advancedSampleData';

const initialState: AppSettings = {
  theme: 'system',
  currency: 'INR',
  dailyLimit: 500,
  notificationsEnabled: true,
  dailyReminderTime: '21:00',
  monthlyReminderDay: 1,
  investmentReminderDay: 15,
  security: DEFAULT_SECURITY,
  backup: DEFAULT_BACKUP,
  whatsappNotificationsEnabled: false,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setSettings: (_state, action: PayloadAction<AppSettings>) => {
      const s = action.payload;
      return {
        ...s,
        security: s.security ?? DEFAULT_SECURITY,
        backup: s.backup ?? DEFAULT_BACKUP,
        whatsappNotificationsEnabled: s.whatsappNotificationsEnabled ?? false,
      };
    },
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.theme = action.payload;
    },
    setDailyLimit: (state, action: PayloadAction<number>) => {
      state.dailyLimit = action.payload;
    },
    setNotificationsEnabled: (state, action: PayloadAction<boolean>) => {
      state.notificationsEnabled = action.payload;
    },
    setWhatsappEnabled: (state, action: PayloadAction<boolean>) => {
      state.whatsappNotificationsEnabled = action.payload;
    },
    updateSecurity: (state, action: PayloadAction<Partial<SecuritySettings>>) => {
      state.security = {...state.security, ...action.payload};
    },
    updateBackup: (state, action: PayloadAction<Partial<BackupSettings>>) => {
      state.backup = {...state.backup, ...action.payload};
    },
    updateReminderSettings: (
      state,
      action: PayloadAction<Partial<AppSettings>>,
    ) => {
      Object.assign(state, action.payload);
    },
  },
});

export const {
  setSettings,
  setTheme,
  setDailyLimit,
  setNotificationsEnabled,
  setWhatsappEnabled,
  updateSecurity,
  updateBackup,
  updateReminderSettings,
} = settingsSlice.actions;
export default settingsSlice.reducer;
