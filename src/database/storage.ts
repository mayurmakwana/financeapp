import AsyncStorage from '@react-native-async-storage/async-storage';
import {createMMKV} from 'react-native-mmkv';
import {AppState} from '../models/types';
import {STORAGE_KEY} from '../utils/constants';

const mmkv = createMMKV({id: 'financial-freedom-tracker'});

export const storage = {
  set: (key: string, value: string): void => {
    try {
      mmkv.set(key, value);
    } catch {
      AsyncStorage.setItem(key, value);
    }
  },
  get: (key: string): string | undefined => {
    try {
      return mmkv.getString(key);
    } catch {
      return undefined;
    }
  },
  remove: (key: string): void => {
    try {
      mmkv.remove(key);
    } catch {
      AsyncStorage.removeItem(key);
    }
  },
};

export const saveAppState = async (state: AppState): Promise<void> => {
  const json = JSON.stringify(state);
  storage.set(STORAGE_KEY, json);
  await AsyncStorage.setItem(STORAGE_KEY, json);
};

export const loadAppState = async (): Promise<AppState | null> => {
  try {
    const mmkvData = storage.get(STORAGE_KEY);
    if (mmkvData) {
      return JSON.parse(mmkvData) as AppState;
    }
    const asyncData = await AsyncStorage.getItem(STORAGE_KEY);
    if (asyncData) {
      return JSON.parse(asyncData) as AppState;
    }
    return null;
  } catch {
    return null;
  }
};

export const clearAppState = async (): Promise<void> => {
  storage.remove(STORAGE_KEY);
  await AsyncStorage.removeItem(STORAGE_KEY);
};
