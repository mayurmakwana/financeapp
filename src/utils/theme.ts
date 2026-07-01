import {MD3Theme} from 'react-native-paper';

export type AppColors = MD3Theme['colors'] & {
  card: string;
  positive: string;
  negative: string;
  warning: string;
};

export type AppTheme = MD3Theme & {
  colors: AppColors;
};

export const getAppColors = (theme: MD3Theme): AppColors =>
  theme.colors as AppColors;
