import React, {useMemo} from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, Card, useTheme} from 'react-native-paper';
import {ScreenContainer} from '../components/ScreenContainer';
import {ExpensePieChart} from '../charts/ExpensePieChart';
import {useAppSelector} from '../redux/hooks';
import {formatINR, formatPercent} from '../utils/currency';
import {
  calculateCAGR,
  calculateGainLoss,
  calculateGainLossPercent,
  calculateXIRR,
  getAllocationByAssetType,
} from '../utils/investmentMetrics';

export const InvestmentTrackerScreen: React.FC = () => {
  const theme = useTheme();
  const holdings = useAppSelector(s => s.holdings.items);

  const totalInvested = holdings.reduce((s, h) => s + h.investedAmount, 0);
  const totalCurrent = holdings.reduce((s, h) => s + h.currentValue, 0);
  const totalGL = totalCurrent - totalInvested;
  const xirr = useMemo(() => calculateXIRR(holdings), [holdings]);
  const allocation = useMemo(
    () =>
      Object.entries(getAllocationByAssetType(holdings)).map(([name, amount]) => ({
        name,
        amount,
      })),
    [holdings],
  );

  return (
    <ScreenContainer>
      <Text variant="headlineSmall" style={styles.heading}>Investment Tracker</Text>

      <View style={styles.summary}>
        <Card style={styles.stat} mode="elevated">
          <Card.Content>
            <Text variant="labelSmall">Invested</Text>
            <Text variant="titleMedium" style={{fontWeight: '700'}}>{formatINR(totalInvested)}</Text>
          </Card.Content>
        </Card>
        <Card style={styles.stat} mode="elevated">
          <Card.Content>
            <Text variant="labelSmall">Current</Text>
            <Text variant="titleMedium" style={{fontWeight: '700'}}>{formatINR(totalCurrent)}</Text>
          </Card.Content>
        </Card>
        <Card style={styles.stat} mode="elevated">
          <Card.Content>
            <Text variant="labelSmall">XIRR</Text>
            <Text variant="titleMedium" style={{fontWeight: '700'}}>{xirr.toFixed(2)}%</Text>
          </Card.Content>
        </Card>
      </View>

      <ExpensePieChart data={allocation} />

      {holdings.map(h => {
        const gl = calculateGainLoss(h);
        const glPct = calculateGainLossPercent(h);
        const cagr = calculateCAGR(h);
        return (
          <Card key={h.id} style={styles.holding} mode="outlined">
            <Card.Content>
              <Text variant="titleMedium" style={{fontWeight: '600'}}>{h.name}</Text>
              <Text variant="bodySmall" style={{color: theme.colors.onSurfaceVariant}}>
                {h.assetType} · Since {h.investmentDate}
              </Text>
              <View style={styles.holdingRow}>
                <Text variant="bodyMedium">Invested: {formatINR(h.investedAmount)}</Text>
                <Text variant="bodyMedium">Current: {formatINR(h.currentValue)}</Text>
              </View>
              <View style={styles.holdingRow}>
                <Text style={{color: gl >= 0 ? '#16A34A' : '#DC2626', fontWeight: '600'}}>
                  G/L: {formatINR(gl)} ({formatPercent(glPct)})
                </Text>
                <Text variant="bodySmall">CAGR: {cagr.toFixed(2)}%</Text>
              </View>
            </Card.Content>
          </Card>
        );
      })}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heading: {fontWeight: '700', marginBottom: 16},
  summary: {flexDirection: 'row', gap: 8, marginBottom: 16},
  stat: {flex: 1},
  holding: {marginBottom: 8},
  holdingRow: {flexDirection: 'row', justifyContent: 'space-between', marginTop: 6},
});
