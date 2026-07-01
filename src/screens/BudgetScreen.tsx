import React, {useMemo} from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import {ScreenContainer} from '../components/ScreenContainer';
import {BudgetRow} from '../components/BudgetRow';
import {useAppSelector} from '../redux/hooks';
import {useExpenseStats} from '../hooks/useExpenseStats';
import {formatINR} from '../utils/currency';
import {getExpensesByCategory, getMonthExpenses} from '../utils/calculations';
import {getAppColors} from '../utils/theme';

export const BudgetScreen: React.FC = () => {
  const theme = useTheme();
  const colors = getAppColors(theme);
  const budget = useAppSelector(s => s.budget.categories);
  const expenses = useAppSelector(s => s.expenses.items);
  const stats = useExpenseStats();

  const actualByCategory = useMemo(() => {
    const monthExpenses = getMonthExpenses(expenses);
    return getExpensesByCategory(monthExpenses);
  }, [expenses]);

  const totalBudget = budget.reduce((sum, b) => sum + b.budget, 0);
  const totalActual = stats.monthTotal;

  return (
    <ScreenContainer>
      <Text variant="headlineSmall" style={styles.heading}>
        Monthly Budget
      </Text>

      <View style={[styles.summary, {backgroundColor: theme.colors.primaryContainer}]}>
        <View style={styles.summaryItem}>
          <Text variant="labelMedium">Total Budget</Text>
          <Text variant="titleLarge" style={{fontWeight: '700'}}>
            {formatINR(totalBudget)}
          </Text>
        </View>
        <View style={styles.summaryItem}>
          <Text variant="labelMedium">Total Actual</Text>
          <Text variant="titleLarge" style={{fontWeight: '700'}}>
            {formatINR(totalActual)}
          </Text>
        </View>
        <View style={styles.summaryItem}>
          <Text variant="labelMedium">Difference</Text>
          <Text
            variant="titleLarge"
            style={{
              fontWeight: '700',
              color:
                totalBudget - totalActual >= 0
                  ? colors.positive
                  : colors.negative,
            }}>
            {formatINR(totalBudget - totalActual)}
          </Text>
        </View>
      </View>

      <Text variant="titleMedium" style={styles.section}>
        Category Breakdown
      </Text>

      {budget.map(item => (
        <BudgetRow
          key={item.category}
          category={item.category}
          budget={item.budget}
          actual={actualByCategory[item.category] ?? 0}
        />
      ))}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heading: {fontWeight: '700', marginBottom: 16},
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
  },
  summaryItem: {alignItems: 'center', flex: 1},
  section: {fontWeight: '600', marginBottom: 12},
});
