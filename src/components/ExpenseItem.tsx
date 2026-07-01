import React from 'react';
import {StyleSheet, View} from 'react-native';
import {IconButton, Text, useTheme} from 'react-native-paper';
import {Expense} from '../models/types';
import {formatINR} from '../utils/currency';
import {formatDisplayDate} from '../utils/date';
import {CATEGORY_COLORS} from '../utils/constants';

interface Props {
  expense: Expense;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export const ExpenseItem: React.FC<Props> = ({expense, onEdit, onDelete}) => {
  const theme = useTheme();
  const color = CATEGORY_COLORS[expense.category] ?? theme.colors.primary;

  return (
    <View style={[styles.row, {backgroundColor: theme.colors.surface}]}>
      <View style={[styles.dot, {backgroundColor: color}]} />
      <View style={styles.content}>
        <Text variant="titleSmall" style={{fontWeight: '600'}}>
          {expense.description}
        </Text>
        <Text variant="bodySmall" style={{color: theme.colors.onSurfaceVariant}}>
          {expense.category} · {formatDisplayDate(expense.date)} · {expense.paymentMode}
        </Text>
      </View>
      <Text variant="titleSmall" style={{color: theme.colors.primary, fontWeight: '700'}}>
        {formatINR(expense.amount)}
      </Text>
      <IconButton icon="pencil" size={18} onPress={() => onEdit(expense)} />
      <IconButton icon="delete" size={18} iconColor={theme.colors.error} onPress={() => onDelete(expense.id)} />
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    elevation: 1,
  },
  dot: {width: 8, height: 40, borderRadius: 4, marginRight: 12},
  content: {flex: 1},
});
