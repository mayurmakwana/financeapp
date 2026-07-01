import React, {useMemo, useState} from 'react';
import {StyleSheet, View, Alert} from 'react-native';
import {Text, TextInput, Button, Card, useTheme} from 'react-native-paper';
import {ScreenContainer} from '../components/ScreenContainer';
import {ProjectionChart} from '../charts/ProjectionChart';
import {useAppSelector} from '../redux/hooks';
import {formatINR, parseAmount} from '../utils/currency';
import {calculateSWP} from '../utils/swp';
import {SWPInputs} from '../models/types';
import {getProjectionSeries} from '../utils/projections';

export const SWPPlannerScreen: React.FC = () => {
  const theme = useTheme();
  const projection = useAppSelector(s => s.projection);
  const corpus = useAppSelector(s => s.corpus);

  const [inputs, setInputs] = useState<SWPInputs>({
    corpus: projection.corpus,
    expectedReturn: projection.expectedReturn,
    inflation: projection.inflation,
    monthlyWithdrawal: projection.monthlyExpense,
    currentAge: projection.currentAge,
  });

  const result = useMemo(() => calculateSWP(inputs), [inputs]);
  const chartData = useMemo(
    () =>
      getProjectionSeries({
        currentAge: inputs.currentAge,
        corpus: inputs.corpus,
        monthlyExpense: inputs.monthlyWithdrawal,
        expectedReturn: inputs.expectedReturn,
        inflation: inputs.inflation,
      }),
    [inputs],
  );

  const update = (field: keyof SWPInputs, value: string) => {
    setInputs(prev => ({...prev, [field]: parseAmount(value)}));
  };

  return (
    <ScreenContainer>
      <Text variant="headlineSmall" style={styles.heading}>SWP Planner</Text>

      {(['corpus', 'expectedReturn', 'inflation', 'monthlyWithdrawal', 'currentAge'] as const).map(
        field => (
          <TextInput
            key={field}
            label={field.replace(/([A-Z])/g, ' $1')}
            value={String(inputs[field])}
            onChangeText={v => update(field, v)}
            mode="outlined"
            keyboardType="numeric"
            style={styles.input}
          />
        ),
      )}

      <View style={styles.grid}>
        <Card style={styles.stat} mode="elevated">
          <Card.Content>
            <Text variant="labelMedium">Corpus at 60</Text>
            <Text variant="titleLarge" style={{fontWeight: '700', color: theme.colors.primary}}>
              {formatINR(result.corpusAt60, true)}
            </Text>
          </Card.Content>
        </Card>
        <Card style={styles.stat} mode="elevated">
          <Card.Content>
            <Text variant="labelMedium">Corpus at 70</Text>
            <Text variant="titleLarge" style={{fontWeight: '700', color: theme.colors.primary}}>
              {formatINR(result.corpusAt70, true)}
            </Text>
          </Card.Content>
        </Card>
      </View>

      <Card style={styles.card} mode="outlined">
        <Card.Content>
          <Text variant="titleMedium" style={{fontWeight: '600'}}>Safe Withdrawal</Text>
          <Text variant="bodyMedium">Rate: {result.safeWithdrawalRate.toFixed(2)}% p.a.</Text>
          <Text variant="bodyMedium">Sustainable monthly: {formatINR(result.monthlySustainable)}</Text>
          {result.exhaustionDate ? (
            <Text variant="bodySmall" style={{color: theme.colors.error, marginTop: 8}}>
              Corpus exhaustion: {result.exhaustionDate}
            </Text>
          ) : (
            <Text variant="bodySmall" style={{color: theme.colors.primary, marginTop: 8}}>
              Corpus sustains beyond 50 years at current withdrawal
            </Text>
          )}
        </Card.Content>
      </Card>

      <ProjectionChart data={chartData} />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heading: {fontWeight: '700', marginBottom: 16},
  input: {marginBottom: 10},
  grid: {flexDirection: 'row', gap: 8, marginBottom: 12},
  stat: {flex: 1},
  card: {marginBottom: 16},
});
