import React from 'react';
import {Dimensions, StyleSheet, View} from 'react-native';
import {LineChart} from 'react-native-chart-kit';
import {Card, Text, useTheme} from 'react-native-paper';

interface Props {
  data: {month: string; amount: number}[];
}

const screenWidth = Dimensions.get('window').width - 64;

export const ExpenseTrendChart: React.FC<Props> = ({data}) => {
  const theme = useTheme();

  const labels = data.map(d => d.month.slice(5));
  const values = data.map(d => d.amount);

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium" style={styles.title}>
          Monthly Expense Trend
        </Text>
        <View style={styles.chartWrap}>
          <LineChart
            data={{
              labels,
              datasets: [{data: values.length ? values : [0]}],
            }}
            width={screenWidth}
            height={200}
            chartConfig={{
              backgroundColor: theme.colors.surface,
              backgroundGradientFrom: theme.colors.surface,
              backgroundGradientTo: theme.colors.surface,
              decimalPlaces: 0,
              color: () => theme.colors.primary,
              labelColor: () => theme.colors.onSurfaceVariant,
              propsForDots: {r: '4', strokeWidth: '2', stroke: theme.colors.primary},
            }}
            bezier
            style={styles.chart}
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
  chart: {borderRadius: 12},
});
