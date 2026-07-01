import React, {useMemo} from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, TextInput, useTheme, Card} from 'react-native-paper';
import {ScreenContainer} from '../components/ScreenContainer';
import {AllocationProgressBar} from '../components/AllocationProgressBar';
import {useAppDispatch, useAppSelector} from '../redux/hooks';
import {updateInvestment} from '../redux/slices/investmentSlice';
import {formatINR, parseAmount} from '../utils/currency';
import {
  getInvestmentTotal,
  getRebalancingSuggestions,
  getTotalCorpus,
} from '../utils/calculations';
import {getAppColors} from '../utils/theme';

export const InvestmentScreen: React.FC = () => {
  const theme = useTheme();
  const colors = getAppColors(theme);
  const dispatch = useAppDispatch();
  const investments = useAppSelector(s => s.investment.allocations);
  const corpus = useAppSelector(s => s.corpus);

  const totalCorpus = getTotalCorpus(corpus);
  const investmentTotal = getInvestmentTotal(investments);

  const suggestions = useMemo(
    () => getRebalancingSuggestions(investments, totalCorpus),
    [investments, totalCorpus],
  );

  return (
    <ScreenContainer>
      <Text variant="headlineSmall" style={styles.heading}>
        Investment Portfolio
      </Text>
      <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant, marginBottom: 16}}>
        Total allocated: {formatINR(investmentTotal)}
      </Text>

      {investments.map(inv => {
        const targetAmount = (inv.targetPercent / 100) * totalCorpus;
        const actualPercent =
          totalCorpus > 0 ? (inv.actualAmount / totalCorpus) * 100 : 0;

        return (
          <Card key={inv.name} style={styles.card} mode="elevated">
            <Card.Content>
              <Text variant="titleMedium" style={{fontWeight: '600'}}>
                {inv.name}
              </Text>
              <Text variant="bodySmall" style={{color: theme.colors.onSurfaceVariant, marginBottom: 8}}>
                Target: {inv.targetPercent}% ({formatINR(targetAmount)})
              </Text>
              <TextInput
                label="Actual Amount (₹)"
                value={String(inv.actualAmount)}
                onChangeText={v =>
                  dispatch(
                    updateInvestment({
                      name: inv.name,
                      actualAmount: parseAmount(v),
                    }),
                  )
                }
                mode="outlined"
                keyboardType="numeric"
                style={styles.input}
              />
              <AllocationProgressBar
                label="Allocation"
                value={actualPercent}
                max={inv.targetPercent}
                formatValue={v => `${v.toFixed(1)}%`}
              />
              <Text variant="bodySmall">
                Difference:{' '}
                <Text
                  style={{
                    color:
                      targetAmount - inv.actualAmount >= 0
                        ? colors.positive
                        : colors.negative,
                    fontWeight: '600',
                  }}>
                  {formatINR(targetAmount - inv.actualAmount)}
                </Text>
              </Text>
            </Card.Content>
          </Card>
        );
      })}

      <Text variant="titleMedium" style={styles.section}>
        Rebalancing Suggestions
      </Text>
      {suggestions.map(s => (
        <View
          key={s.name}
          style={[styles.suggestion, {backgroundColor: theme.colors.surface}]}>
          <Text variant="bodyMedium" style={{fontWeight: '600'}}>
            {s.name}
          </Text>
          <Text
            variant="bodySmall"
            style={{
              color:
                s.action === 'ok'
                  ? colors.positive
                  : s.action === 'increase'
                    ? theme.colors.primary
                    : theme.colors.error,
            }}>
            {s.action === 'ok'
              ? 'On target'
              : s.action === 'increase'
                ? `Increase by ${formatINR(Math.abs(s.difference))}`
                : `Reduce by ${formatINR(Math.abs(s.difference))}`}
          </Text>
        </View>
      ))}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heading: {fontWeight: '700', marginBottom: 4},
  card: {marginBottom: 12},
  input: {marginBottom: 8},
  section: {fontWeight: '600', marginTop: 16, marginBottom: 12},
  suggestion: {
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
