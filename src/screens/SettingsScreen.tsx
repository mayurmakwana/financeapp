import React, {useState} from 'react';
import {StyleSheet, Alert} from 'react-native';
import {
  Text,
  Switch,
  List,
  SegmentedButtons,
  TextInput,
  Button,
  useTheme,
} from 'react-native-paper';
import {ScreenContainer} from '../components/ScreenContainer';
import {useAppDispatch, useAppSelector} from '../redux/hooks';
import {buildAppState} from '../redux/store';
import {
  setTheme,
  setDailyLimit,
  setNotificationsEnabled,
  setWhatsappEnabled,
  updateReminderSettings,
  updateSecurity,
  updateBackup,
} from '../redux/slices/settingsSlice';
import {createBackup} from '../services/backupService';
import {ThemeMode, LockMethod} from '../models/types';
import {parseAmount} from '../utils/currency';
import {hashPin, isBiometricAvailable} from '../services/securityService';
import {
  initNotifications,
  scheduleDailyReminder,
  scheduleMonthlyReminder,
  scheduleInvestmentReminder,
  cancelAllReminders,
} from '../services/notificationService';
import {
  uploadBackupToDrive,
  signInGoogle,
  listDriveBackups,
  downloadBackupFromDrive,
} from '../services/googleDriveService';
import {restoreBackup} from '../services/backupService';
import {
  setExpenses,
} from '../redux/slices/expenseSlice';
import {setBudget} from '../redux/slices/budgetSlice';
import {setCorpus} from '../redux/slices/corpusSlice';
import {setInvestments} from '../redux/slices/investmentSlice';
import {setHoldings} from '../redux/slices/holdingsSlice';
import {setNetWorth} from '../redux/slices/netWorthSlice';
import {setProjection} from '../redux/slices/projectionSlice';
import {setViolations} from '../redux/slices/violationSlice';
import {setSettings} from '../redux/slices/settingsSlice';
import {setAccounts} from '../redux/slices/accountsSlice';
import {setRecurringExpenses} from '../redux/slices/recurringSlice';
import {setGoals} from '../redux/slices/goalsSlice';

export const SettingsScreen: React.FC = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const settings = useAppSelector(s => s.settings);
  const rootState = useAppSelector(s => s);
  const [pinInput, setPinInput] = useState('');
  const [bioAvailable, setBioAvailable] = useState(false);

  React.useEffect(() => {
    isBiometricAvailable().then(setBioAvailable);
  }, []);

  const handleThemeChange = (value: string) => {
    dispatch(setTheme(value as ThemeMode));
  };

  const handleNotificationsToggle = async (enabled: boolean) => {
    dispatch(setNotificationsEnabled(enabled));
    if (enabled) {
      await initNotifications();
      await scheduleDailyReminder(settings.dailyReminderTime);
      await scheduleMonthlyReminder(settings.monthlyReminderDay);
      await scheduleInvestmentReminder(settings.investmentReminderDay);
    } else {
      await cancelAllReminders();
    }
  };

  const handleBackup = async () => {
    try {
      await createBackup(buildAppState(rootState));
    } catch {
      Alert.alert('Backup', 'Backup cancelled or failed');
    }
  };

  const handleGoogleBackup = async () => {
    try {
      await signInGoogle();
      await uploadBackupToDrive(buildAppState(rootState));
      dispatch(updateBackup({
        googleDriveConnected: true,
        lastGoogleDriveBackupAt: new Date().toISOString(),
      }));
      Alert.alert('Success', 'Backup uploaded to Google Drive');
    } catch (e) {
      Alert.alert('Google Drive', 'Backup failed. Configure Web Client ID in googleDriveService.ts');
    }
  };

  const handleGoogleRestore = async () => {
    try {
      await signInGoogle();
      const files = await listDriveBackups();
      if (!files.length) {
        Alert.alert('Restore', 'No backups found on Drive');
        return;
      }
      const state = await downloadBackupFromDrive(files[0].id);
      await restoreBackup(JSON.stringify(state));
      dispatch(setExpenses(state.expenses));
      dispatch(setBudget(state.budget));
      dispatch(setCorpus(state.corpus));
      dispatch(setInvestments(state.investments));
      dispatch(setHoldings(state.holdings ?? []));
      dispatch(setNetWorth(state.netWorth));
      dispatch(setProjection(state.projection));
      dispatch(setViolations(state.violations));
      dispatch(setSettings(state.settings));
      dispatch(setAccounts(state.accounts ?? []));
      dispatch(setRecurringExpenses(state.recurringExpenses ?? []));
      dispatch(setGoals(state.goals ?? []));
      Alert.alert('Success', 'Restored from Google Drive');
    } catch {
      Alert.alert('Restore', 'Failed to restore from Drive');
    }
  };

  const setPin = () => {
    if (pinInput.length < 4) {
      Alert.alert('PIN', 'PIN must be at least 4 digits');
      return;
    }
    dispatch(
      updateSecurity({
        pinHash: hashPin(pinInput),
        appLockEnabled: true,
        lockMethod: bioAvailable ? 'both' : 'pin',
      }),
    );
    setPinInput('');
    Alert.alert('Security', 'App lock enabled');
  };

  return (
    <ScreenContainer>
      <Text variant="headlineSmall" style={styles.heading}>Settings</Text>

      <List.Section>
        <List.Subheader>Appearance</List.Subheader>
        <SegmentedButtons
          value={settings.theme}
          onValueChange={handleThemeChange}
          buttons={[
            {value: 'light', label: 'Light'},
            {value: 'dark', label: 'Dark'},
            {value: 'system', label: 'System'},
          ]}
          style={styles.segment}
        />
      </List.Section>

      <List.Section>
        <List.Subheader>Security</List.Subheader>
        <List.Item
          title="App Lock"
          description={settings.security.appLockEnabled ? 'Enabled' : 'Disabled'}
          right={() => (
            <Switch
              value={settings.security.appLockEnabled}
              onValueChange={v => {
                dispatch(updateSecurity({appLockEnabled: v, lockMethod: v ? 'pin' : 'none'}));
              }}
            />
          )}
        />
        <List.Item
          title="Encrypted Storage"
          right={() => (
            <Switch
              value={settings.security.encryptedStorage}
              onValueChange={v => {
                dispatch(updateSecurity({encryptedStorage: v}));
              }}
            />
          )}
        />
        <TextInput
          label="Set PIN (4-6 digits)"
          value={pinInput}
          onChangeText={setPinInput}
          secureTextEntry
          keyboardType="number-pad"
          maxLength={6}
          mode="outlined"
          style={styles.input}
        />
        <Button mode="outlined" icon="lock" onPress={setPin} style={styles.btn}>
          Enable PIN Lock
        </Button>
        {bioAvailable ? (
          <Button
            mode="outlined"
            icon="fingerprint"
            onPress={() =>
              dispatch(updateSecurity({lockMethod: 'biometric' as LockMethod, appLockEnabled: true}))
            }
            style={styles.btn}>
            Enable Fingerprint
          </Button>
        ) : null}
      </List.Section>

      <List.Section>
        <List.Subheader>Financial</List.Subheader>
        <TextInput
          label="Daily Spending Limit (₹)"
          value={String(settings.dailyLimit)}
          onChangeText={v => dispatch(setDailyLimit(parseAmount(v)))}
          mode="outlined"
          keyboardType="numeric"
          style={styles.input}
        />
      </List.Section>

      <List.Section>
        <List.Subheader>Notifications</List.Subheader>
        <List.Item
          title="Push Notifications"
          right={() => (
            <Switch value={settings.notificationsEnabled} onValueChange={handleNotificationsToggle} />
          )}
        />
        <List.Item
          title="WhatsApp Reports"
          right={() => (
            <Switch
              value={settings.whatsappNotificationsEnabled}
              onValueChange={v => {
                dispatch(setWhatsappEnabled(v));
              }}
            />
          )}
        />
      </List.Section>

      <List.Section>
        <List.Subheader>Backup & Restore</List.Subheader>
        <List.Item
          title="Auto Backup to Google Drive"
          right={() => (
            <Switch
              value={settings.backup.autoBackupEnabled}
              onValueChange={v => {
                dispatch(updateBackup({autoBackupEnabled: v}));
              }}
            />
          )}
        />
        <Button mode="contained" icon="backup-restore" onPress={handleBackup} style={styles.btn}>
          Local Backup (Share)
        </Button>
        <Button mode="contained" icon="google-drive" onPress={handleGoogleBackup} style={styles.btn}>
          Backup to Google Drive
        </Button>
        <Button mode="outlined" icon="cloud-download" onPress={handleGoogleRestore} style={styles.btn}>
          Restore from Google Drive
        </Button>
      </List.Section>

      <Text variant="bodySmall" style={styles.footer}>
        Financial Freedom Tracker v1.1.0 · Offline First
      </Text>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heading: {fontWeight: '700', marginBottom: 8},
  segment: {marginHorizontal: 16, marginBottom: 8},
  input: {marginHorizontal: 16, marginBottom: 12},
  btn: {marginHorizontal: 16, marginBottom: 10},
  footer: {textAlign: 'center', marginTop: 24, opacity: 0.6},
});
