import React, {useMemo} from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import {ScreenContainer} from '../components/ScreenContainer';
import {StatCard} from '../components/StatCard';
import {AlertCard} from '../components/AlertCard';
import {ExpensePieChart} from '../charts/ExpensePieChart';
import {ExpenseTrendChart} from '../charts/ExpenseTrendChart';
import {CorpusGrowthChart} from '../charts/CorpusGrowthChart';
import {BudgetVsActualChart} from '../charts/BudgetVsActualChart';
import {useAppSelector} from '../redux/hooks';
import {useExpenseStats} from '../hooks/useExpenseStats';
import {useDailyLimit} from '../hooks/useDailyLimit';
import {formatINR, formatPercent} from '../utils/currency';
import {
  getExpensesByCategory,
  getInvestmentTotal,
  getMonthlyTrend,
  getNetWorth,
  getTotalCorpus,
  getCorpusGrowthPercent,
} from '../utils/calculations';
import {MONTHLY_BUDGET_TOTAL, STARTING_CORPUS} from '../utils/constants';
import {getLastNMonths} from '../utils/date';
import {getMonthExpenses} from '../utils/calculations';
import {getAppColors} from '../utils/theme';

export const DashboardScreen: React.FC = () => {
  const theme = useTheme();
  const colors = getAppColors(theme);
  const expenses = useAppSelector(s => s.expenses.items);
  const corpus = useAppSelector(s => s.corpus);
  const budget = useAppSelector(s => s.budget.categories);
  const investments = useAppSelector(s => s.investment.allocations);
  const netWorthState = useAppSelector(s => s.netWorth);
  const stats = useExpenseStats();
  const {isExceeded, todayTotal, dailyLimit} = useDailyLimit();

  const totalCorpus = getTotalCorpus(corpus);
  const netWorth = getNetWorth(netWorthState);
  const emergencyFund =
    investments.find(i => i.name === 'Emergency Fund')?.actualAmount ?? 0;
  const investmentTotal = getInvestmentTotal(investments);
  const corpusGrowth = getCorpusGrowthPercent(totalCorpus);

  const pieData = useMemo(() => {
    const byCat = getExpensesByCategory(getMonthExpenses(expenses));
    return Object.entries(byCat).map(([name, amount]) => ({name, amount}));
  }, [expenses]);

  const trendData = useMemo(
    () => getMonthlyTrend(expenses, getLastNMonths(6)),
    [expenses],
  );

  const budgetChart = useMemo(() => {
    const monthExpenses = getMonthExpenses(expenses);
    const actualByCat = getExpensesByCategory(monthExpenses);
    const topCategories = budget.slice(0, 6);
    return {
      categories: topCategories.map(b => b.category),
      budgetData: topCategories.map(b => b.budget),
      actualData: topCategories.map(
        b => actualByCat[b.category] ?? 0,
      ),
    };
  }, [budget, expenses]);

  return (
    <ScreenContainer>
      <Text variant="headlineSmall" style={styles.heading}>
        Financial Freedom Tracker
      </Text>
      <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant, marginBottom: 16}}>
        Survive long-term on your ₹33.78L corpus
      </Text>

      {isExceeded ? (
        <AlertCard
          message={`Today's spending exceeded ₹${dailyLimit} limit`}
          amount={`Spent ${formatINR(todayTotal)} today`}
        />
      ) : null}

      <View style={styles.grid}>
        <StatCard title="Current Corpus" value={formatINR(totalCorpus)} subtitle={formatPercent(corpusGrowth)} />
        <StatCard title="Monthly Budget" value={formatINR(MONTHLY_BUDGET_TOTAL)} />
        <StatCard title="Daily Budget" value={formatINR(stats.dailyBudget)} />
        <StatCard title="Monthly Expenses" value={formatINR(stats.monthTotal)} color={stats.monthTotal > MONTHLY_BUDGET_TOTAL ? theme.colors.error : undefined} />
        <StatCard title="Remaining Budget" value={formatINR(stats.remaining)} color={stats.remaining >= 0 ? colors.positive : colors.negative} />
        <StatCard title="Net Worth" value={formatINR(netWorth)} />
        <StatCard title="Emergency Fund" value={formatINR(emergencyFund)} />
        <StatCard title="Investment Allocation" value={formatINR(investmentTotal)} />
      </View>

      <View style={styles.usageBar}>
        <Text variant="labelMedium">Budget Used: {stats.usedPercent.toFixed(1)}%</Text>
        <View style={[styles.bar, {backgroundColor: theme.colors.surfaceVariant}]}>
          <View
            style={[
              styles.barFill,
              {
                width: `${Math.min(stats.usedPercent, 100)}%`,
                backgroundColor:
                  stats.usedPercent > 100
                    ? theme.colors.error
                    : theme.colors.primary,
              },
            ]}
          />
        </View>
      </View>

      <ExpensePieChart data={pieData} />
      <ExpenseTrendChart data={trendData} />
      <CorpusGrowthChart currentCorpus={totalCorpus} startingCorpus={STARTING_CORPUS} />
      <BudgetVsActualChart
        categories={budgetChart.categories}
        budgetData={budgetChart.budgetData}
        actualData={budgetChart.actualData}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heading: {fontWeight: '700', marginBottom: 4},
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
  },
  usageBar: {marginVertical: 16},
  bar: {height: 8, borderRadius: 4, marginTop: 6, overflow: 'hidden'},
  barFill: {height: '100%', borderRadius: 4},
});
