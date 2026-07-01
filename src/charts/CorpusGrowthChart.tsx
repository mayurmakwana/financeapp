import React from 'react';
import {Dimensions, StyleSheet, View} from 'react-native';
import {LineChart} from 'react-native-chart-kit';
import {Card, Text, useTheme} from 'react-native-paper';
import {formatINR} from '../utils/currency';

interface Props {
  currentCorpus: number;
  startingCorpus: number;
}

const screenWidth = Dimensions.get('window').width - 64;

export const CorpusGrowthChart: React.FC<Props> = ({
  currentCorpus,
  startingCorpus,
}) => {
  const theme = useTheme();
  const growth = ((currentCorpus - startingCorpus) / startingCorpus) * 100;
  const mid = startingCorpus + (currentCorpus - startingCorpus) * 0.5;

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium" style={styles.title}>
          Corpus Growth
        </Text>
        <Text variant="bodySmall" style={{color: theme.colors.onSurfaceVariant, marginBottom: 8}}>
          {growth >= 0 ? '+' : ''}{growth.toFixed(1)}% from starting corpus
        </Text>
        <View style={styles.chartWrap}>
          <LineChart
            data={{
              labels: ['Start', 'Mid', 'Now'],
              datasets: [{data: [startingCorpus / 100000, mid / 100000, currentCorpus / 100000]}],
            }}
            width={screenWidth}
            height={180}
            chartConfig={{
              backgroundColor: theme.colors.surface,
              backgroundGradientFrom: theme.colors.surface,
              backgroundGradientTo: theme.colors.surface,
              decimalPlaces: 1,
              color: () => theme.colors.secondary,
              labelColor: () => theme.colors.onSurfaceVariant,
            }}
            style={styles.chart}
            formatYLabel={v => `₹${v}L`}
          />
        </View>
        <Text variant="bodySmall" style={{textAlign: 'center', marginTop: 4}}>
          Current: {formatINR(currentCorpus, true)}
        </Text>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {marginBottom: 16},
  title: {marginBottom: 4, fontWeight: '600'},
  chartWrap: {alignItems: 'center'},
  chart: {borderRadius: 12},
});
