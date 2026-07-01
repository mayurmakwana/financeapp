import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface Props {
  title: string;
  message: string;
  icon?: string;
}

export const EmptyState: React.FC<Props> = ({
  title,
  message,
  icon = 'clipboard-text-outline',
}) => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <Icon name={icon} size={64} color={theme.colors.onSurfaceVariant} />
      <Text variant="titleMedium" style={styles.title}>
        {title}
      </Text>
      <Text
        variant="bodyMedium"
        style={{color: theme.colors.onSurfaceVariant, textAlign: 'center'}}>
        {message}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  title: {marginTop: 16, marginBottom: 8, fontWeight: '600'},
});
