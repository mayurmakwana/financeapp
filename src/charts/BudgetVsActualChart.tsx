import React from 'react';
import {Dimensions, StyleSheet, View} from 'react-native';
import {BarChart} from 'react-native-chart-kit';
import {Card, Text, useTheme} from 'react-native-paper';

interface Props {
  categories: string[];
  budgetData: number[];
  actualData: number[];
}

const screenWidth = Dimensions.get('window').width - 64;

export const BudgetVsActualChart: React.FC<Props> = ({
  categories,
  budgetData,
  actualData,
}) => {
  const theme = useTheme();
  const labels = categories.map(c => c.split(' ')[0].slice(0, 5));

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium" style={styles.title}>
          Budget vs Actual
        </Text>
        <View style={styles.chartWrap}>
          <BarChart
            data={{
              labels,
              datasets: [
                {data: budgetData.length ? budgetData : [0]},
              ],
            }}
            width={screenWidth}
            height={200}
            yAxisLabel="₹"
            yAxisSuffix=""
            chartConfig={{
              backgroundColor: theme.colors.surface,
              backgroundGradientFrom: theme.colors.surface,
              backgroundGradientTo: theme.colors.surface,
              decimalPlaces: 0,
              color: () => theme.colors.primary,
              labelColor: () => theme.colors.onSurfaceVariant,
            }}
            style={styles.chart}
            showValuesOnTopOfBars
          />
        </View>
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.dot, {backgroundColor: theme.colors.primary}]} />
            <Text variant="bodySmall">Budget</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.dot, {backgroundColor: theme.colors.tertiary}]} />
            <Text variant="bodySmall">Actual (see list below)</Text>
          </View>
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
  legend: {flexDirection: 'row', justifyContent: 'center', gap: 20, marginTop: 8},
  legendItem: {flexDirection: 'row', alignItems: 'center', gap: 6},
  dot: {width: 10, height: 10, borderRadius: 5},
});
