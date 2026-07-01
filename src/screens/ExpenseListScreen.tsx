import React, {useMemo, useState} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {FAB, Text, useTheme, Chip} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {ScreenContainer} from '../components/ScreenContainer';
import {ExpenseItem} from '../components/ExpenseItem';
import {SearchFilterBar} from '../components/SearchFilterBar';
import {EmptyState} from '../components/EmptyState';
import {useAppDispatch, useAppSelector} from '../redux/hooks';
import {deleteExpense} from '../redux/slices/expenseSlice';
import {useExpenseStats} from '../hooks/useExpenseStats';
import {formatINR} from '../utils/currency';
import {Expense, ExpenseCategory} from '../models/types';
import {RootStackParamList} from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const ExpenseListScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const dispatch = useAppDispatch();
  const expenses = useAppSelector(s => s.expenses.items);
  const stats = useExpenseStats();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<ExpenseCategory | 'All'>('All');
  const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'week' | 'month'>('all');

  const filtered = useMemo(() => {
    let result = [...expenses];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        e =>
          e.description.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          e.notes?.toLowerCase().includes(q),
      );
    }
    if (category !== 'All') {
      result = result.filter(e => e.category === category);
    }
  const now = new Date();
    if (dateFilter === 'today') {
      const today = now.toISOString().slice(0, 10);
      result = result.filter(e => e.date === today);
    }
    return result.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );
  }, [expenses, search, category, dateFilter]);

  const handleEdit = (expense: Expense) => {
    navigation.navigate('ExpenseForm', {expense});
  };

  const handleDelete = (id: string) => {
    dispatch(deleteExpense(id));
  };

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <ScreenContainer>
        <Text variant="headlineSmall" style={styles.heading}>
          Daily Expenses
        </Text>

        <View style={styles.statsRow}>
          <View style={[styles.statBox, {backgroundColor: theme.colors.surface}]}>
            <Text variant="labelSmall">Today</Text>
            <Text variant="titleMedium">{formatINR(stats.todayTotal)}</Text>
          </View>
          <View style={[styles.statBox, {backgroundColor: theme.colors.surface}]}>
            <Text variant="labelSmall">This Week</Text>
            <Text variant="titleMedium">{formatINR(stats.weekTotal)}</Text>
          </View>
          <View style={[styles.statBox, {backgroundColor: theme.colors.surface}]}>
            <Text variant="labelSmall">This Month</Text>
            <Text variant="titleMedium">{formatINR(stats.monthTotal)}</Text>
          </View>
        </View>

        <SearchFilterBar
          search={search}
          onSearchChange={setSearch}
          selectedCategory={category}
          onCategoryChange={setCategory}
        />

        <View style={styles.dateChips}>
          {(['all', 'today', 'week', 'month'] as const).map(f => (
            <Chip
              key={f}
              selected={dateFilter === f}
              onPress={() => setDateFilter(f)}
              compact>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Chip>
          ))}
        </View>

        {filtered.length === 0 ? (
          <EmptyState
            title="No Expenses"
            message="Tap + to add your first expense"
          />
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={item => item.id}
            renderItem={({item}) => (
              <ExpenseItem
                expense={item}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            )}
            scrollEnabled={false}
          />
        )}
      </ScreenContainer>

      <FAB
        icon="plus"
        style={[styles.fab, {backgroundColor: theme.colors.primary}]}
        onPress={() => navigation.navigate('ExpenseForm', {})}
        color="#fff"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  heading: {fontWeight: '700', marginBottom: 12},
  statsRow: {flexDirection: 'row', gap: 8, marginBottom: 16},
  statBox: {flex: 1, padding: 12, borderRadius: 12, alignItems: 'center'},
  dateChips: {flexDirection: 'row', gap: 6, marginBottom: 12, flexWrap: 'wrap'},
  fab: {position: 'absolute', right: 16, bottom: 16},
});
