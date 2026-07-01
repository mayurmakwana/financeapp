import React, {useState} from 'react';
import {StyleSheet, View, Alert} from 'react-native';
import {Text, FAB, TextInput, Button, Menu} from 'react-native-paper';
import {ScreenContainer} from '../components/ScreenContainer';
import {GoalCard} from '../components/GoalCard';
import {useAppDispatch, useAppSelector} from '../redux/hooks';
import {addGoal, deleteGoal, updateGoalProgress} from '../redux/slices/goalsSlice';
import {FinancialGoal, GoalType} from '../models/types';
import {parseAmount} from '../utils/currency';
import {toISODate} from '../utils/date';

const GOAL_TYPES: GoalType[] = [
  'Emergency Fund',
  'Corpus',
  'Retirement',
  'House',
  'Vehicle',
];

export const GoalPlannerScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const goals = useAppSelector(s => s.goals.items);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState<GoalType>('Emergency Fund');
  const [target, setTarget] = useState('');
  const [current, setCurrent] = useState('');
  const [menuVisible, setMenuVisible] = useState(false);

  const handleAdd = () => {
    if (!title || !target) {
      Alert.alert('Error', 'Fill required fields');
      return;
    }
    dispatch(
      addGoal({
        type,
        title,
        targetAmount: parseAmount(target),
        currentAmount: parseAmount(current),
        targetDate: toISODate(new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)),
      }),
    );
    setShowForm(false);
    setTitle('');
    setTarget('');
    setCurrent('');
  };

  return (
    <View style={styles.container}>
      <ScreenContainer>
        <Text variant="headlineSmall" style={styles.heading}>Goal Planner</Text>
        {goals.map(goal => (
          <GoalCard
            key={goal.id}
            goal={goal}
            onPress={() =>
              Alert.alert(goal.title, 'Update progress?', [
                {text: 'Cancel'},
                {
                  text: 'Delete',
                  style: 'destructive',
                  onPress: () => dispatch(deleteGoal(goal.id)),
                },
              ])
            }
          />
        ))}
        {showForm ? (
          <View style={styles.form}>
            <TextInput label="Goal Title" value={title} onChangeText={setTitle} mode="outlined" style={styles.input} />
            <Menu visible={menuVisible} onDismiss={() => setMenuVisible(false)} anchor={
              <Button mode="outlined" onPress={() => setMenuVisible(true)} style={styles.input}>{type}</Button>
            }>
              {GOAL_TYPES.map(t => (
                <Menu.Item key={t} onPress={() => { setType(t); setMenuVisible(false); }} title={t} />
              ))}
            </Menu>
            <TextInput label="Target (₹)" value={target} onChangeText={setTarget} keyboardType="numeric" mode="outlined" style={styles.input} />
            <TextInput label="Current (₹)" value={current} onChangeText={setCurrent} keyboardType="numeric" mode="outlined" style={styles.input} />
            <Button mode="contained" onPress={handleAdd}>Save Goal</Button>
          </View>
        ) : null}
      </ScreenContainer>
      <FAB icon="plus" style={styles.fab} onPress={() => setShowForm(!showForm)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  heading: {fontWeight: '700', marginBottom: 16},
  form: {marginTop: 16},
  input: {marginBottom: 10},
  fab: {position: 'absolute', right: 16, bottom: 16},
});
