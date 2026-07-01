import React, {useMemo} from 'react';
import {StyleSheet, View, Dimensions} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import {LineChart, BarChart} from 'react-native-chart-kit';
import {ScreenContainer} from '../components/ScreenContainer';
import {ExpensePieChart} from '../charts/ExpensePieChart';
import {CorpusGrowthChart} from '../charts/CorpusGrowthChart';
import {ProjectionChart} from '../charts/ProjectionChart';
import {BudgetVsActualChart} from '../charts/BudgetVsActualChart';
import {ExpenseTrendChart} from '../charts/ExpenseTrendChart';
import {NetWorthChart} from '../charts/NetWorthChart';
import {useAppSelector} from '../redux/hooks';
import {
  getExpensesByCategory,
  getMonthlyTrend,
  getMonthExpenses,
  getNetWorth,
  getTotalAssets,
  getTotalCorpus,
  getTotalLiabilities,
} from '../utils/calculations';
import {MONTHLY_BUDGET_TOTAL, STARTING_CORPUS} from '../utils/constants';
import {getLastNMonths} from '../utils/date';
import {getProjectionSeries} from '../utils/projections';
import {getAllocationByAssetType} from '../utils/investmentMetrics';

const screenWidth = Dimensions.get('window').width - 64;

export const AnalyticsScreen: React.FC = () => {
  const theme = useTheme();
  const expenses = useAppSelector(s => s.expenses.items);
  const budget = useAppSelector(s => s.budget.categories);
  const corpus = useAppSelector(s => s.corpus);
  const projection = useAppSelector(s => s.projection);
  const netWorth = useAppSelector(s => s.netWorth);
  const holdings = useAppSelector(s => s.holdings.items);

  const monthExpenses = useMemo(() => getMonthExpenses(expenses), [expenses]);
  const pieData = useMemo(() => {
    const byCat = getExpensesByCategory(monthExpenses);
    return Object.entries(byCat).map(([name, amount]) => ({name, amount}));
  }, [monthExpenses]);

  const trendData = useMemo(
    () => getMonthlyTrend(expenses, getLastNMonths(6)),
    [expenses],
  );

  const budgetChart = useMemo(() => {
    const actualByCat = getExpensesByCategory(monthExpenses);
    const top = budget.slice(0, 6);
    return {
      categories: top.map(b => b.category),
      budgetData: top.map(b => b.budget),
      actualData: top.map(b => actualByCat[b.category] ?? 0),
    };
  }, [budget, monthExpenses]);

  const totalCorpus = getTotalCorpus(corpus);
  const assets = getTotalAssets(netWorth);
  const liabilities = getTotalLiabilities(netWorth);
  const net = getNetWorth(netWorth);
  const projectionSeries = useMemo(() => getProjectionSeries(projection), [projection]);
  const investAlloc = useMemo(
    () =>
      Object.entries(getAllocationByAssetType(holdings)).map(([name, amount]) => ({
        name,
        amount,
      })),
    [holdings],
  );

  const budgetUtil = useMemo(() => {
    const monthTotal = monthExpenses.reduce((s, e) => s + e.amount, 0);
    const used = (monthTotal / MONTHLY_BUDGET_TOTAL) * 100;
    return {
      labels: ['Used', 'Left'],
      data: [used / 100, (100 - used) / 100],
    };
  }, [monthExpenses]);

  return (
    <ScreenContainer>
      <Text variant="headlineSmall" style={styles.heading}>Analytics Hub</Text>

      <Text variant="titleMedium" style={styles.section}>Expense Trend</Text>
      <ExpenseTrendChart data={trendData} />

      <Text variant="titleMedium" style={styles.section}>Category Spending</Text>
      <ExpensePieChart data={pieData} />

      <Text variant="titleMedium" style={styles.section}>Budget Utilization</Text>
      <View style={styles.chartWrap}>
        <BarChart
          data={{
            labels: ['Budget %'],
            datasets: [{data: [budgetUtil.data[0] * 100]}],
          }}
          width={screenWidth}
          height={160}
          yAxisLabel=""
          yAxisSuffix="%"
          chartConfig={{
            backgroundColor: theme.colors.surface,
            backgroundGradientFrom: theme.colors.surface,
            backgroundGradientTo: theme.colors.surface,
            color: () => theme.colors.primary,
            labelColor: () => theme.colors.onSurfaceVariant,
          }}
          style={styles.chart}
        />
      </View>

      <Text variant="titleMedium" style={styles.section}>Corpus Trend</Text>
      <CorpusGrowthChart currentCorpus={totalCorpus} startingCorpus={STARTING_CORPUS} />

      <Text variant="titleMedium" style={styles.section}>Net Worth Trend</Text>
      <NetWorthChart assets={assets} liabilities={liabilities} netWorth={net} />

      <Text variant="titleMedium" style={styles.section}>Budget vs Actual</Text>
      <BudgetVsActualChart
        categories={budgetChart.categories}
        budgetData={budgetChart.budgetData}
        actualData={budgetChart.actualData}
      />

      <Text variant="titleMedium" style={styles.section}>Investment Allocation</Text>
      <ExpensePieChart data={investAlloc} />

      <Text variant="titleMedium" style={styles.section}>Retirement Projection</Text>
      <ProjectionChart data={projectionSeries} />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heading: {fontWeight: '700', marginBottom: 16},
  section: {fontWeight: '600', marginBottom: 8, marginTop: 8},
  chartWrap: {alignItems: 'center', marginBottom: 16},
  chart: {borderRadius: 12},
});
