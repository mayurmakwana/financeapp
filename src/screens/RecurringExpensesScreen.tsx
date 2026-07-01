import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, Card, Switch, useTheme} from 'react-native-paper';
import {ScreenContainer} from '../components/ScreenContainer';
import {useAppDispatch, useAppSelector} from '../redux/hooks';
import {updateRecurring, deleteRecurring} from '../redux/slices/recurringSlice';
import {formatINR} from '../utils/currency';
import {formatDisplayDate} from '../utils/date';

export const RecurringExpensesScreen: React.FC = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const recurring = useAppSelector(s => s.recurring.items);

  return (
    <ScreenContainer>
      <Text variant="headlineSmall" style={styles.heading}>Recurring Expenses</Text>
      <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant, marginBottom: 16}}>
        Auto-created on due date when app opens
      </Text>
      {recurring.map(r => (
        <Card key={r.id} style={styles.card} mode="outlined">
          <Card.Content>
            <View style={styles.row}>
              <View style={{flex: 1}}>
                <Text variant="titleSmall" style={{fontWeight: '600'}}>{r.description}</Text>
                <Text variant="bodySmall" style={{color: theme.colors.onSurfaceVariant}}>
                  {formatINR(r.amount)} · {r.frequency} · {r.category}
                </Text>
                <Text variant="bodySmall">Next: {formatDisplayDate(r.nextDueDate)}</Text>
              </View>
              <Switch
                value={r.isActive}
                onValueChange={v => {
                  dispatch(updateRecurring({...r, isActive: v}));
                }}
              />
            </View>
          </Card.Content>
        </Card>
      ))}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heading: {fontWeight: '700', marginBottom: 4},
  card: {marginBottom: 8},
  row: {flexDirection: 'row', alignItems: 'center'},
});
