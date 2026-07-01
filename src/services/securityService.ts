import ReactNativeBiometrics from 'react-native-biometrics';
import {createMMKV} from 'react-native-mmkv';

const rnBiometrics = new ReactNativeBiometrics();

let secureStorage: ReturnType<typeof createMMKV> | null = null;

const getSecureStorage = (encryptionKey: string) => {
  if (!secureStorage) {
    secureStorage = createMMKV({
      id: 'fft-secure',
      encryptionKey,
    });
  }
  return secureStorage;
};

export const hashPin = (pin: string): string => {
  let hash = 0;
  for (let i = 0; i < pin.length; i++) {
    hash = (hash << 5) - hash + pin.charCodeAt(i);
    hash |= 0;
  }
  return `fft_${Math.abs(hash).toString(36)}`;
};

export const verifyPin = (pin: string, pinHash: string): boolean =>
  hashPin(pin) === pinHash;

export const isBiometricAvailable = async (): Promise<boolean> => {
  const {available} = await rnBiometrics.isSensorAvailable();
  return available;
};

export const authenticateBiometric = async (): Promise<boolean> => {
  const {success} = await rnBiometrics.simplePrompt({
    promptMessage: 'Unlock Financial Freedom Tracker',
    cancelButtonText: 'Cancel',
  });
  return success;
};

export const storeSecureValue = (key: string, value: string, pin: string): void => {
  const storage = getSecureStorage(pin.padEnd(16, '0').slice(0, 16));
  storage.set(key, value);
};

export const getSecureValue = (key: string, pin: string): string | undefined => {
  const storage = getSecureStorage(pin.padEnd(16, '0').slice(0, 16));
  return storage.getString(key);
};
