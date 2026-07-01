import React from 'react';
import {StyleSheet} from 'react-native';
import {List, Text, useTheme} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {ScreenContainer} from '../components/ScreenContainer';
import {MoreStackParamList} from '../navigation/types';

type Nav = NativeStackNavigationProp<MoreStackParamList>;

const MENU_ITEMS: {
  title: string;
  subtitle: string;
  icon: string;
  screen: keyof MoreStackParamList;
}[] = [
  {title: 'AI Financial Advisor', subtitle: 'Scores & recommendations', icon: 'robot', screen: 'AIAdvisor'},
  {title: 'Analytics Hub', subtitle: 'All charts in one place', icon: 'chart-line', screen: 'Analytics'},
  {title: 'Investment Holdings', subtitle: 'CAGR, XIRR, gain/loss', icon: 'finance', screen: 'InvestmentTracker'},
  {title: 'Investment Allocation', subtitle: 'Target vs actual', icon: 'chart-donut', screen: 'Investment'},
  {title: 'Retirement Projection', subtitle: 'Age 60 / 70 survival', icon: 'timeline-clock', screen: 'Projection'},
  {title: 'SWP Planner', subtitle: 'Withdrawal & exhaustion', icon: 'cash-clock', screen: 'SWPPlanner'},
  {title: 'Goal Planner', subtitle: 'Track financial goals', icon: 'flag-checkered', screen: 'Goals'},
  {title: 'Accounts', subtitle: 'Cash, Bank, UPI, Cards', icon: 'wallet', screen: 'Accounts'},
  {title: 'Recurring Expenses', subtitle: 'Auto monthly/quarterly', icon: 'repeat', screen: 'Recurring'},
  {title: 'Net Worth', subtitle: 'Assets minus liabilities', icon: 'scale-balance', screen: 'NetWorth'},
  {title: 'WhatsApp Reports', subtitle: 'Share summaries', icon: 'whatsapp', screen: 'WhatsApp'},
  {title: 'CSV Import', subtitle: 'Import & auto-categorize', icon: 'file-import', screen: 'CSVImport'},
  {title: 'Reports & PDF', subtitle: 'Export all report types', icon: 'file-chart', screen: 'Reports'},
  {title: 'Settings', subtitle: 'Security, backup, theme', icon: 'cog', screen: 'Settings'},
];

export const MoreMenuScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();

  return (
    <ScreenContainer>
      <Text variant="headlineSmall" style={styles.heading}>
        More Features
      </Text>
      {MENU_ITEMS.map(item => (
        <List.Item
          key={item.screen}
          title={item.title}
          description={item.subtitle}
          left={props => <List.Icon {...props} icon={item.icon} color={theme.colors.primary} />}
          right={props => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => navigation.navigate(item.screen)}
          style={[styles.item, {backgroundColor: theme.colors.surface}]}
        />
      ))}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heading: {fontWeight: '700', marginBottom: 16},
  item: {borderRadius: 12, marginBottom: 8},
});
