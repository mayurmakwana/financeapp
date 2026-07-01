import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Card, Text, useTheme} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface Props {
  message: string;
  amount?: string;
}

export const AlertCard: React.FC<Props> = ({message, amount}) => {
  const theme = useTheme();

  return (
    <Card
      style={[styles.card, {backgroundColor: theme.colors.errorContainer}]}
      mode="elevated">
      <Card.Content style={styles.content}>
        <Icon name="alert-circle" size={28} color={theme.colors.error} />
        <View style={styles.textWrap}>
          <Text variant="titleSmall" style={{color: theme.colors.error, fontWeight: '700'}}>
            {message}
          </Text>
          {amount ? (
            <Text variant="bodyMedium" style={{color: theme.colors.error}}>
              {amount}
            </Text>
          ) : null}
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {marginBottom: 16},
  content: {flexDirection: 'row', alignItems: 'center', gap: 12},
  textWrap: {flex: 1},
});
