import {useMemo} from 'react';
import {useColorScheme} from 'react-native';
import {MD3DarkTheme, MD3LightTheme, adaptNavigationTheme} from 'react-native-paper';
import {DarkTheme as NavDarkTheme, DefaultTheme as NavLightTheme} from '@react-navigation/native';
import {useAppSelector} from '../redux/hooks';

const brandColors = {
  primary: '#1E3A5F',
  secondary: '#2E7D32',
  accent: '#F59E0B',
  error: '#DC2626',
  success: '#16A34A',
  warning: '#D97706',
};

const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: brandColors.primary,
    secondary: brandColors.secondary,
    tertiary: brandColors.accent,
    error: brandColors.error,
    background: '#F1F5F9',
    surface: '#FFFFFF',
    surfaceVariant: '#E2E8F0',
    onSurface: '#1E293B',
    onSurfaceVariant: '#64748B',
    card: '#FFFFFF',
    positive: brandColors.success,
    negative: brandColors.error,
    warning: brandColors.warning,
  },
};

const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#60A5FA',
    secondary: '#4ADE80',
    tertiary: '#FBBF24',
    error: '#F87171',
    background: '#0F172A',
    surface: '#1E293B',
    surfaceVariant: '#334155',
    onSurface: '#F1F5F9',
    onSurfaceVariant: '#94A3B8',
    card: '#1E293B',
    positive: '#4ADE80',
    negative: '#F87171',
    warning: '#FBBF24',
  },
};

const {LightTheme: adaptedLight, DarkTheme: adaptedDark} = adaptNavigationTheme({
  reactNavigationLight: NavLightTheme,
  reactNavigationDark: NavDarkTheme,
});

export const useAppTheme = () => {
  const systemScheme = useColorScheme();
  const themeMode = useAppSelector(s => s.settings.theme);

  const isDark = useMemo(() => {
    if (themeMode === 'system') {
      return systemScheme === 'dark';
    }
    return themeMode === 'dark';
  }, [themeMode, systemScheme]);

  const paperTheme = isDark ? darkTheme : lightTheme;
  const navTheme = isDark ? adaptedDark : adaptedLight;

  return {paperTheme, navTheme, isDark};
};

export type AppTheme = typeof lightTheme;
