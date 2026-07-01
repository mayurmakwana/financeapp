import React, {useMemo} from 'react';
import {StyleSheet, View, Alert} from 'react-native';
import {Text, Button, Switch, Card, useTheme} from 'react-native-paper';
import {ScreenContainer} from '../components/ScreenContainer';
import {useAppSelector} from '../redux/hooks';
import {
  formatDailyWhatsAppSummary,
  formatMonthlyWhatsAppSummary,
  formatInvestmentWhatsAppSummary,
  shareToWhatsApp,
  shareText,
} from '../services/whatsappService';

export const WhatsAppScreen: React.FC = () => {
  const theme = useTheme();
  const state = useAppSelector(s => s);

  const daily = useMemo(() => formatDailyWhatsAppSummary(state), [state]);
  const monthly = useMemo(() => formatMonthlyWhatsAppSummary(state), [state]);
  const investment = useMemo(() => formatInvestmentWhatsAppSummary(state), [state]);

  const share = async (message: string, label: string) => {
    try {
      await shareToWhatsApp(message);
    } catch {
      try {
        await shareText(message, label);
      } catch {
        Alert.alert('Share', 'Could not open WhatsApp');
      }
    }
  };

  return (
    <ScreenContainer>
      <Text variant="headlineSmall" style={styles.heading}>WhatsApp Reports</Text>
      <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant, marginBottom: 16}}>
        Share formatted financial summaries to WhatsApp
      </Text>

      <Card style={styles.card} mode="elevated">
        <Card.Content>
          <Text variant="titleMedium" style={{fontWeight: '600'}}>Daily Summary</Text>
          <Text variant="bodySmall" style={styles.preview}>{daily}</Text>
          <Button mode="contained" icon="whatsapp" onPress={() => share(daily, 'Daily Summary')} style={styles.btn}>
            Share to WhatsApp
          </Button>
        </Card.Content>
      </Card>

      <Card style={styles.card} mode="elevated">
        <Card.Content>
          <Text variant="titleMedium" style={{fontWeight: '600'}}>Monthly Summary</Text>
          <Text variant="bodySmall" style={styles.preview}>{monthly}</Text>
          <Button mode="contained" icon="whatsapp" onPress={() => share(monthly, 'Monthly Summary')} style={styles.btn}>
            Share to WhatsApp
          </Button>
        </Card.Content>
      </Card>

      <Card style={styles.card} mode="elevated">
        <Card.Content>
          <Text variant="titleMedium" style={{fontWeight: '600'}}>Investment Summary</Text>
          <Text variant="bodySmall" style={styles.preview}>{investment}</Text>
          <Button mode="contained" icon="whatsapp" onPress={() => share(investment, 'Investment Summary')} style={styles.btn}>
            Share to WhatsApp
          </Button>
        </Card.Content>
      </Card>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heading: {fontWeight: '700', marginBottom: 4},
  card: {marginBottom: 12},
  preview: {marginVertical: 8, opacity: 0.7},
  btn: {marginTop: 4},
});
