import type {MD3Colors} from 'react-native-paper/lib/typescript/types';

declare global {
  namespace ReactNativePaper {
    interface ThemeColors extends MD3Colors {
      card: string;
      positive: string;
      negative: string;
      warning: string;
    }
  }
}

export {};
