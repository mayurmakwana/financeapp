import React, {useState, useCallback, useEffect} from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, TextInput, Button, useTheme} from 'react-native-paper';
import {useAppSelector} from '../redux/hooks';
import {
  verifyPin,
  authenticateBiometric,
  isBiometricAvailable,
} from '../services/securityService';

interface Props {
  onUnlock: () => void;
}

export const AppLockScreen: React.FC<Props> = ({onUnlock}) => {
  const theme = useTheme();
  const security = useAppSelector(s => s.settings.security);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [bioAvailable, setBioAvailable] = useState(false);

  useEffect(() => {
    isBiometricAvailable().then(setBioAvailable);
  }, []);

  const tryUnlock = useCallback(() => {
    if (security.pinHash && verifyPin(pin, security.pinHash)) {
      onUnlock();
      return;
    }
    setError('Incorrect PIN');
  }, [pin, security.pinHash, onUnlock]);

  const tryBiometric = useCallback(async () => {
    const ok = await authenticateBiometric();
    if (ok) {
      onUnlock();
    }
  }, [onUnlock]);

  useEffect(() => {
    if (
      bioAvailable &&
      (security.lockMethod === 'biometric' || security.lockMethod === 'both')
    ) {
      tryBiometric();
    }
  }, [bioAvailable, security.lockMethod, tryBiometric]);

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <Text variant="headlineMedium" style={styles.title}>
        Financial Freedom Tracker
      </Text>
      <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant, marginBottom: 24}}>
        Enter PIN to unlock
      </Text>
      <TextInput
        label="PIN"
        value={pin}
        onChangeText={setPin}
        secureTextEntry
        keyboardType="number-pad"
        maxLength={6}
        mode="outlined"
        style={styles.input}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button mode="contained" onPress={tryUnlock} style={styles.btn}>
        Unlock
      </Button>
      {bioAvailable &&
      (security.lockMethod === 'biometric' || security.lockMethod === 'both') ? (
        <Button mode="outlined" onPress={tryBiometric} style={styles.btn} icon="fingerprint">
          Use Fingerprint
        </Button>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', padding: 32},
  title: {fontWeight: '700', textAlign: 'center', marginBottom: 8},
  input: {marginBottom: 8},
  error: {color: '#DC2626', marginBottom: 8},
  btn: {marginTop: 8},
});
