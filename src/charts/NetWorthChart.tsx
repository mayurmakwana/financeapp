import React from 'react';
import {Dimensions, StyleSheet, View} from 'react-native';
import {BarChart} from 'react-native-chart-kit';
import {Card, Text, useTheme} from 'react-native-paper';

interface Props {
  assets: number;
  liabilities: number;
  netWorth: number;
}

const screenWidth = Dimensions.get('window').width - 64;

export const NetWorthChart: React.FC<Props> = ({
  assets,
  liabilities,
  netWorth,
}) => {
  const theme = useTheme();

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium" style={styles.title}>
          Net Worth Overview
        </Text>
        <View style={styles.chartWrap}>
          <BarChart
            data={{
              labels: ['Assets', 'Liabilities', 'Net'],
              datasets: [
                {
                  data: [
                    assets / 100000,
                    liabilities / 100000,
                    Math.max(netWorth, 0) / 100000,
                  ],
                },
              ],
            }}
            width={screenWidth}
            height={200}
            yAxisLabel="₹"
            yAxisSuffix="L"
            chartConfig={{
              backgroundColor: theme.colors.surface,
              backgroundGradientFrom: theme.colors.surface,
              backgroundGradientTo: theme.colors.surface,
              decimalPlaces: 1,
              color: (opacity = 1) => `rgba(30, 58, 95, ${opacity})`,
              labelColor: () => theme.colors.onSurfaceVariant,
            }}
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
