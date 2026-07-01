import React from 'react';
import {StyleSheet, View} from 'react-native';
import {ProgressBar, Text, useTheme} from 'react-native-paper';

interface Props {
  label: string;
  value: number;
  max: number;
  showValues?: boolean;
  formatValue?: (v: number) => string;
}

export const AllocationProgressBar: React.FC<Props> = ({
  label,
  value,
  max,
  showValues = true,
  formatValue = v => `${v.toFixed(1)}%`,
}) => {
  const theme = useTheme();
  const progress = max > 0 ? Math.min(value / max, 1) : 0;
  const isOver = value > max;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="bodyMedium">{label}</Text>
        {showValues ? (
          <Text
            variant="bodySmall"
            style={{color: isOver ? theme.colors.error : theme.colors.primary}}>
            {formatValue(value)} / {formatValue(max)}
          </Text>
        ) : null}
      </View>
      <ProgressBar
        progress={progress}
        color={isOver ? theme.colors.error : theme.colors.primary}
        style={styles.bar}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {marginBottom: 16},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  bar: {height: 8, borderRadius: 4},
});
