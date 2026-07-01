import React from 'react';
import {Dimensions, StyleSheet, View} from 'react-native';
import {LineChart} from 'react-native-chart-kit';
import {Card, Text, useTheme} from 'react-native-paper';
import {formatINR} from '../utils/currency';

interface Props {
  data: {age: number; corpus: number}[];
}

const screenWidth = Dimensions.get('window').width - 64;

export const ProjectionChart: React.FC<Props> = ({data}) => {
  const theme = useTheme();
  const labels = data.map(d => `${d.age}`);
  const values = data.map(d => d.corpus / 100000);

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium" style={styles.title}>
          Retirement Projection
        </Text>
        <View style={styles.chartWrap}>
          <LineChart
            data={{
              labels,
              datasets: [{data: values.length ? values : [0]}],
            }}
            width={screenWidth}
            height={220}
            chartConfig={{
              backgroundColor: theme.colors.surface,
              backgroundGradientFrom: theme.colors.surface,
              backgroundGradientTo: theme.colors.surface,
              decimalPlaces: 1,
              color: () => theme.colors.secondary,
              labelColor: () => theme.colors.onSurfaceVariant,
            }}
            bezier
            style={styles.chart}
            formatYLabel={v => `₹${v}L`}
          />
        </View>
        {data.length > 0 ? (
          <Text variant="bodySmall" style={{textAlign: 'center', marginTop: 4}}>
            At 70: {formatINR(data[data.length - 1]?.corpus ?? 0, true)}
          </Text>
        ) : null}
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
