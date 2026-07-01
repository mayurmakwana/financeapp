import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, TextInput, useTheme} from 'react-native-paper';
import {ScreenContainer} from '../components/ScreenContainer';
import {StatCard} from '../components/StatCard';
import {NetWorthChart} from '../charts/NetWorthChart';
import {useAppDispatch, useAppSelector} from '../redux/hooks';
import {updateAsset, updateLiability} from '../redux/slices/netWorthSlice';
import {formatINR, parseAmount} from '../utils/currency';
import {
  getNetWorth,
  getTotalAssets,
  getTotalLiabilities,
} from '../utils/calculations';
import {getAppColors} from '../utils/theme';
import {NetWorth} from '../models/types';

const ASSET_FIELDS: {key: keyof NetWorth['assets']; label: string}[] = [
  {key: 'bankBalance', label: 'Bank Balance'},
  {key: 'fd', label: 'Fixed Deposits'},
  {key: 'mutualFunds', label: 'Mutual Funds'},
  {key: 'stocks', label: 'Stocks'},
  {key: 'gold', label: 'Gold'},
  {key: 'cash', label: 'Cash'},
];

const LIABILITY_FIELDS: {key: keyof NetWorth['liabilities']; label: string}[] = [
  {key: 'loan', label: 'Loan'},
  {key: 'creditCard', label: 'Credit Card'},
  {key: 'otherDebt', label: 'Other Debt'},
];

export const NetWorthScreen: React.FC = () => {
  const theme = useTheme();
  const colors = getAppColors(theme);
  const dispatch = useAppDispatch();
  const netWorth = useAppSelector(s => s.netWorth);

  const assets = getTotalAssets(netWorth);
  const liabilities = getTotalLiabilities(netWorth);
  const net = getNetWorth(netWorth);

  return (
    <ScreenContainer>
      <Text variant="headlineSmall" style={styles.heading}>
        Net Worth Dashboard
      </Text>

      <View style={styles.grid}>
        <StatCard title="Total Assets" value={formatINR(assets)} />
        <StatCard title="Total Liabilities" value={formatINR(liabilities)} color={theme.colors.error} />
        <StatCard
          title="Net Worth"
          value={formatINR(net)}
          color={net >= 0 ? colors.positive : colors.negative}
        />
      </View>

      <NetWorthChart assets={assets} liabilities={liabilities} netWorth={net} />

      <Text variant="titleMedium" style={styles.section}>Assets</Text>
      {ASSET_FIELDS.map(({key, label}) => (
        <TextInput
          key={key}
          label={`${label} (₹)`}
          value={String(netWorth.assets[key])}
          onChangeText={v =>
            dispatch(updateAsset({field: key, value: parseAmount(v)}))
          }
          mode="outlined"
          keyboardType="numeric"
          style={styles.input}
        />
      ))}

      <Text variant="titleMedium" style={styles.section}>Liabilities</Text>
      {LIABILITY_FIELDS.map(({key, label}) => (
        <TextInput
          key={key}
          label={`${label} (₹)`}
          value={String(netWorth.liabilities[key])}
          onChangeText={v =>
            dispatch(updateLiability({field: key, value: parseAmount(v)}))
          }
          mode="outlined"
          keyboardType="numeric"
          style={styles.input}
        />
      ))}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heading: {fontWeight: '700', marginBottom: 16},
  grid: {flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16},
  section: {fontWeight: '600', marginTop: 8, marginBottom: 12},
  input: {marginBottom: 10},
});
