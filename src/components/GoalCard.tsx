import React, {memo} from 'react';
import {StyleSheet, View} from 'react-native';
import {Card, Text, ProgressBar, useTheme} from 'react-native-paper';
import {FinancialGoal} from '../models/types';
import {formatINR} from '../utils/currency';
import {differenceInDays, parseISO} from 'date-fns';

interface Props {
  goal: FinancialGoal;
  onPress?: () => void;
}

export const GoalCard: React.FC<Props> = memo(({goal, onPress}) => {
  const theme = useTheme();
  const progress =
    goal.targetAmount > 0 ? goal.currentAmount / goal.targetAmount : 0;
  const daysLeft = differenceInDays(parseISO(goal.targetDate), new Date());

  return (
    <Card style={styles.card} onPress={onPress} mode="elevated">
      <Card.Content>
        <Text variant="titleMedium" style={{fontWeight: '600'}}>
          {goal.title}
        </Text>
        <Text variant="bodySmall" style={{color: theme.colors.onSurfaceVariant}}>
          {goal.type} · {daysLeft > 0 ? `${daysLeft} days left` : 'Overdue'}
        </Text>
        <ProgressBar progress={Math.min(progress, 1)} style={styles.bar} />
        <View style={styles.row}>
          <Text variant="bodyMedium">
            {formatINR(goal.currentAmount)} / {formatINR(goal.targetAmount)}
          </Text>
          <Text variant="titleSmall" style={{fontWeight: '700', color: theme.colors.primary}}>
            {(progress * 100).toFixed(0)}%
          </Text>
        </View>
      </Card.Content>
    </Card>
  );
});

const styles = StyleSheet.create({
  card: {marginBottom: 12},
  bar: {marginVertical: 10, height: 8, borderRadius: 4},
  row: {flexDirection: 'row', justifyContent: 'space-between'},
});
