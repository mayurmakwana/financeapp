import React, {memo} from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';

interface Props {
  label: string;
  score: number;
  color?: string;
}

export const ScoreGauge: React.FC<Props> = memo(({label, score, color}) => {
  const theme = useTheme();
  const c = color ?? (score >= 70 ? '#16A34A' : score >= 40 ? '#D97706' : '#DC2626');

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.surface}]}>
      <Text variant="labelMedium" style={{color: theme.colors.onSurfaceVariant}}>
        {label}
      </Text>
      <Text style={[styles.score, {color: c}]}>{Math.round(score)}</Text>
      <View style={[styles.bar, {backgroundColor: theme.colors.surfaceVariant}]}>
        <View style={[styles.fill, {width: `${Math.min(score, 100)}%`, backgroundColor: c}]} />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {flex: 1, padding: 16, borderRadius: 12, minWidth: '30%'},
  score: {fontSize: 32, fontWeight: '800', marginVertical: 4},
  bar: {height: 6, borderRadius: 3, overflow: 'hidden'},
  fill: {height: '100%', borderRadius: 3},
});
