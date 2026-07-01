import React from 'react';
import {Dimensions, StyleSheet, View} from 'react-native';
import {PieChart} from 'react-native-chart-kit';
import {Card, Text, useTheme} from 'react-native-paper';
import {CATEGORY_COLORS} from '../utils/constants';

interface Props {
  data: {name: string; amount: number}[];
}

const screenWidth = Dimensions.get('window').width - 64;

export const ExpensePieChart: React.FC<Props> = ({data}) => {
  const theme = useTheme();

  if (data.length === 0) {
    return (
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium">Expense Distribution</Text>
          <Text style={{marginTop: 8, color: theme.colors.onSurfaceVariant}}>
            No expense data available
          </Text>
        </Card.Content>
      </Card>
    );
  }

  const chartData = data.map((d, i) => ({
    name: d.name,
    population: d.amount,
    color: CATEGORY_COLORS[d.name] ?? `hsl(${(i * 40) % 360}, 70%, 50%)`,
    legendFontColor: theme.colors.onSurface,
    legendFontSize: 11,
  }));

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium" style={styles.title}>
          Expense Distribution
        </Text>
        <View style={styles.chartWrap}>
          <PieChart
            data={chartData}
            width={screenWidth}
            height={200}
            chartConfig={{
              color: () => theme.colors.primary,
            }}
            accessor="population"
            backgroundColor="transparent"
            paddingLeft="0"
            absolute
          />
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {marginBottom: 16},
  title: {marginBottom: 8, fontWeight: '600'},
  chartWrap: {alignItems: 'center'},
});
