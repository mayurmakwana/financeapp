import React, {lazy, Suspense} from 'react';
import {ActivityIndicator, View} from 'react-native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from 'react-native-paper';
import {DashboardScreen} from '../screens/DashboardScreen';
import {ExpenseListScreen} from '../screens/ExpenseListScreen';
import {ExpenseFormScreen} from '../screens/ExpenseFormScreen';
import {BudgetScreen} from '../screens/BudgetScreen';
import {CorpusScreen} from '../screens/CorpusScreen';
import {MoreMenuScreen} from '../screens/MoreMenuScreen';
import {
  RootStackParamList,
  MainTabParamList,
  MoreStackParamList,
} from './types';

const AIAdvisorScreen = lazy(() =>
  import('../screens/AIAdvisorScreen').then(m => ({default: m.AIAdvisorScreen})),
);
const InvestmentScreen = lazy(() =>
  import('../screens/InvestmentScreen').then(m => ({default: m.InvestmentScreen})),
);
const InvestmentTrackerScreen = lazy(() =>
  import('../screens/InvestmentTrackerScreen').then(m => ({
    default: m.InvestmentTrackerScreen,
  })),
);
const ProjectionScreen = lazy(() =>
  import('../screens/ProjectionScreen').then(m => ({default: m.ProjectionScreen})),
);
const SWPPlannerScreen = lazy(() =>
  import('../screens/SWPPlannerScreen').then(m => ({default: m.SWPPlannerScreen})),
);
const NetWorthScreen = lazy(() =>
  import('../screens/NetWorthScreen').then(m => ({default: m.NetWorthScreen})),
);
const ReportsScreen = lazy(() =>
  import('../screens/ReportsScreen').then(m => ({default: m.ReportsScreen})),
);
const AnalyticsScreen = lazy(() =>
  import('../screens/AnalyticsScreen').then(m => ({default: m.AnalyticsScreen})),
);
const GoalPlannerScreen = lazy(() =>
  import('../screens/GoalPlannerScreen').then(m => ({default: m.GoalPlannerScreen})),
);
const AccountsScreen = lazy(() =>
  import('../screens/AccountsScreen').then(m => ({default: m.AccountsScreen})),
);
const RecurringExpensesScreen = lazy(() =>
  import('../screens/RecurringExpensesScreen').then(m => ({
    default: m.RecurringExpensesScreen,
  })),
);
const CSVImportScreen = lazy(() =>
  import('../screens/CSVImportScreen').then(m => ({default: m.CSVImportScreen})),
);
const WhatsAppScreen = lazy(() =>
  import('../screens/WhatsAppScreen').then(m => ({default: m.WhatsAppScreen})),
);
const SettingsScreen = lazy(() =>
  import('../screens/SettingsScreen').then(m => ({default: m.SettingsScreen})),
);

const Lazy = ({children}: {children: React.ReactNode}) => (
  <Suspense
    fallback={
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" />
      </View>
    }>
    {children}
  </Suspense>
);

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();
const MoreStack = createNativeStackNavigator<MoreStackParamList>();

const wrap = (Component: React.ComponentType) => () => (
  <Lazy>
    <Component />
  </Lazy>
);

const MoreNavigator = () => (
  <MoreStack.Navigator>
    <MoreStack.Screen name="MoreMenu" component={MoreMenuScreen} options={{title: 'More'}} />
    <MoreStack.Screen name="AIAdvisor" component={wrap(AIAdvisorScreen)} options={{title: 'AI Advisor'}} />
    <MoreStack.Screen name="Investment" component={wrap(InvestmentScreen)} options={{title: 'Allocations'}} />
    <MoreStack.Screen name="InvestmentTracker" component={wrap(InvestmentTrackerScreen)} options={{title: 'Holdings'}} />
    <MoreStack.Screen name="Projection" component={wrap(ProjectionScreen)} options={{title: 'Retirement'}} />
    <MoreStack.Screen name="SWPPlanner" component={wrap(SWPPlannerScreen)} options={{title: 'SWP Planner'}} />
    <MoreStack.Screen name="NetWorth" component={wrap(NetWorthScreen)} options={{title: 'Net Worth'}} />
    <MoreStack.Screen name="Analytics" component={wrap(AnalyticsScreen)} options={{title: 'Analytics'}} />
    <MoreStack.Screen name="Goals" component={wrap(GoalPlannerScreen)} options={{title: 'Goals'}} />
    <MoreStack.Screen name="Accounts" component={wrap(AccountsScreen)} options={{title: 'Accounts'}} />
    <MoreStack.Screen name="Recurring" component={wrap(RecurringExpensesScreen)} options={{title: 'Recurring'}} />
    <MoreStack.Screen name="CSVImport" component={wrap(CSVImportScreen)} options={{title: 'Import CSV'}} />
    <MoreStack.Screen name="WhatsApp" component={wrap(WhatsAppScreen)} options={{title: 'WhatsApp'}} />
    <MoreStack.Screen name="Reports" component={wrap(ReportsScreen)} options={{title: 'Reports'}} />
    <MoreStack.Screen name="Settings" component={wrap(SettingsScreen)} options={{title: 'Settings'}} />
  </MoreStack.Navigator>
);

const MainTabs = () => {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.onSurfaceVariant,
        tabBarStyle: {backgroundColor: theme.colors.surface},
        tabBarIcon: ({color, size}) => {
          const icons: Record<string, string> = {
            Dashboard: 'view-dashboard',
            Expenses: 'cash-multiple',
            Budget: 'chart-pie',
            Corpus: 'safe',
            More: 'dots-horizontal',
          };
          return <Icon name={icons[route.name] ?? 'circle'} size={size} color={color} />;
        },
      })}>
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Expenses" component={ExpenseListScreen} />
      <Tab.Screen name="Budget" component={BudgetScreen} />
      <Tab.Screen name="Corpus" component={CorpusScreen} />
      <Tab.Screen name="More" component={MoreNavigator} options={{headerShown: false}} />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen name="MainTabs" component={MainTabs} options={{headerShown: false}} />
    <Stack.Screen
      name="ExpenseForm"
      component={ExpenseFormScreen}
      options={{title: 'Expense', presentation: 'modal'}}
    />
  </Stack.Navigator>
);
