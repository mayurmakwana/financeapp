import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import {formatINR} from '../utils/currency';
import {getAppColors} from '../utils/theme';

interface Props {
  category: string;
  budget: number;
  actual: number;
}

export const BudgetRow: React.FC<Props> = ({category, budget, actual}) => {
  const theme = useTheme();
  const colors = getAppColors(theme);
  const diff = budget - actual;
  const isUnder = diff >= 0;

  return (
    <View style={[styles.row, {backgroundColor: theme.colors.surface}]}>
      <View style={styles.left}>
        <Text variant="bodyMedium" style={{fontWeight: '600'}}>
          {category}
        </Text>
        <Text variant="bodySmall" style={{color: theme.colors.onSurfaceVariant}}>
          Budget: {formatINR(budget)} · Actual: {formatINR(actual)}
        </Text>
      </View>
      <Text
        variant="titleSmall"
        style={{
          color: isUnder ? colors.positive : colors.negative,
          fontWeight: '700',
        }}>
        {isUnder ? '+' : ''}{formatINR(diff)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
  },
  left: {flex: 1},
});
