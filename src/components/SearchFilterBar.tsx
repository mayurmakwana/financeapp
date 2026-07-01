import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Searchbar, Chip, useTheme} from 'react-native-paper';
import {ExpenseCategory} from '../models/types';
import {EXPENSE_CATEGORIES} from '../utils/constants';

interface Props {
  search: string;
  onSearchChange: (text: string) => void;
  selectedCategory: ExpenseCategory | 'All';
  onCategoryChange: (cat: ExpenseCategory | 'All') => void;
}

export const SearchFilterBar: React.FC<Props> = ({
  search,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}) => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search expenses..."
        value={search}
        onChangeText={onSearchChange}
        style={[styles.search, {backgroundColor: theme.colors.surfaceVariant}]}
      />
      <View style={styles.chips}>
        <Chip
          selected={selectedCategory === 'All'}
          onPress={() => onCategoryChange('All')}
          style={styles.chip}>
          All
        </Chip>
        {EXPENSE_CATEGORIES.slice(0, 6).map(cat => (
          <Chip
            key={cat}
            selected={selectedCategory === cat}
            onPress={() => onCategoryChange(cat)}
            style={styles.chip}
            compact>
            {cat.split(' ')[0]}
          </Chip>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {marginBottom: 12},
  search: {marginBottom: 8, elevation: 0},
  chips: {flexDirection: 'row', flexWrap: 'wrap', gap: 6},
  chip: {marginBottom: 4},
});
