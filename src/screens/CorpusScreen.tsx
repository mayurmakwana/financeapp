import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, TextInput, useTheme} from 'react-native-paper';
import {ScreenContainer} from '../components/ScreenContainer';
import {StatCard} from '../components/StatCard';
import {useAppDispatch, useAppSelector} from '../redux/hooks';
import {updateCorpusField} from '../redux/slices/corpusSlice';
import {formatINR, formatPercent, parseAmount} from '../utils/currency';
import {
  getCorpusChange,
  getCorpusGrowthPercent,
  getTotalCorpus,
} from '../utils/calculations';
import {STARTING_CORPUS} from '../utils/constants';
import {getAppColors} from '../utils/theme';
import {CorpusBreakdown} from '../models/types';

const FIELDS: {key: keyof CorpusBreakdown; label: string}[] = [
  {key: 'fd', label: 'Fixed Deposits'},
  {key: 'mutualFunds', label: 'Mutual Funds'},
  {key: 'stocks', label: 'Stocks'},
  {key: 'cash', label: 'Cash'},
  {key: 'gold', label: 'Gold'},
  {key: 'debtFunds', label: 'Debt Funds'},
];

export const CorpusScreen: React.FC = () => {
  const theme = useTheme();
  const colors = getAppColors(theme);
  const dispatch = useAppDispatch();
  const corpus = useAppSelector(s => s.corpus);

  const total = getTotalCorpus(corpus);
  const growth = getCorpusGrowthPercent(total);
  const change = getCorpusChange(total);

  const handleUpdate = (field: keyof CorpusBreakdown, value: string) => {
    dispatch(updateCorpusField({field, value: parseAmount(value)}));
  };

  return (
    <ScreenContainer>
      <Text variant="headlineSmall" style={styles.heading}>
        Corpus Tracker
      </Text>
      <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant, marginBottom: 16}}>
        Starting corpus: {formatINR(STARTING_CORPUS)}
      </Text>

      <View style={styles.grid}>
        <StatCard title="Total Net Worth" value={formatINR(total)} />
        <StatCard
          title="Corpus Growth"
          value={formatPercent(growth)}
          color={growth >= 0 ? colors.positive : colors.negative}
        />
        <StatCard
          title="Corpus Change"
          value={formatINR(change)}
          color={change >= 0 ? colors.positive : colors.negative}
        />
      </View>

      <Text variant="titleMedium" style={styles.section}>
        Update Holdings
      </Text>

      {FIELDS.map(({key, label}) => (
        <TextInput
          key={key}
          label={`${label} (₹)`}
          value={String(corpus[key])}
          onChangeText={v => handleUpdate(key, v)}
          mode="outlined"
          keyboardType="numeric"
          style={styles.input}
        />
      ))}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heading: {fontWeight: '700', marginBottom: 4},
  grid: {flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20},
  section: {fontWeight: '600', marginBottom: 12},
  input: {marginBottom: 10},
});
