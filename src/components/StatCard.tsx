import React from 'react';
import {StyleSheet} from 'react-native';
import {Card, Text, useTheme} from 'react-native-paper';

interface Props {
  title: string;
  value: string;
  subtitle?: string;
  color?: string;
  icon?: string;
}

export const StatCard: React.FC<Props> = ({
  title,
  value,
  subtitle,
  color,
}) => {
  const theme = useTheme();

  return (
    <Card style={[styles.card, {backgroundColor: theme.colors.surface}]} mode="elevated">
      <Card.Content>
        <Text variant="labelMedium" style={{color: theme.colors.onSurfaceVariant}}>
          {title}
        </Text>
        <Text
          variant="titleLarge"
          style={[styles.value, {color: color ?? theme.colors.primary}]}>
          {value}
        </Text>
        {subtitle ? (
          <Text variant="bodySmall" style={{color: theme.colors.onSurfaceVariant}}>
            {subtitle}
          </Text>
        ) : null}
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: '45%',
    marginBottom: 12,
  },
  value: {
    fontWeight: '700',
    marginVertical: 4,
  },
});
