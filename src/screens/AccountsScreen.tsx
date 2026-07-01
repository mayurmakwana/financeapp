import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, TextInput, Card, IconButton, useTheme} from 'react-native-paper';
import {ScreenContainer} from '../components/ScreenContainer';
import {useAppDispatch, useAppSelector} from '../redux/hooks';
import {updateAccountBalance} from '../redux/slices/accountsSlice';
import {formatINR, parseAmount} from '../utils/currency';
import {AccountType} from '../models/types';

const TYPE_ICONS: Record<AccountType, string> = {
  Cash: 'cash',
  Bank: 'bank',
  UPI: 'cellphone',
  'Credit Card': 'credit-card',
  Wallet: 'wallet',
};

export const AccountsScreen: React.FC = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const accounts = useAppSelector(s => s.accounts.items);
  const total = accounts.reduce((s, a) => s + a.balance, 0);

  return (
    <ScreenContainer>
      <Text variant="headlineSmall" style={styles.heading}>Accounts</Text>
      <Card style={styles.totalCard} mode="elevated">
        <Card.Content>
          <Text variant="labelMedium">Combined Balance</Text>
          <Text variant="headlineMedium" style={{fontWeight: '700', color: theme.colors.primary}}>
            {formatINR(total)}
          </Text>
        </Card.Content>
      </Card>
      {accounts.map(acc => (
        <Card key={acc.id} style={styles.card} mode="outlined">
          <Card.Content style={styles.row}>
            <IconButton icon={TYPE_ICONS[acc.type]} size={24} />
            <View style={styles.info}>
              <Text variant="titleSmall" style={{fontWeight: '600'}}>{acc.name}</Text>
              <Text variant="bodySmall" style={{color: theme.colors.onSurfaceVariant}}>{acc.type}</Text>
            </View>
            <TextInput
              value={String(acc.balance)}
              onChangeText={v =>
                dispatch(updateAccountBalance({id: acc.id, balance: parseAmount(v)}))
              }
              keyboardType="numeric"
              mode="outlined"
              dense
              style={styles.balanceInput}
            />
          </Card.Content>
        </Card>
      ))}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heading: {fontWeight: '700', marginBottom: 16},
  totalCard: {marginBottom: 16},
  card: {marginBottom: 8},
  row: {flexDirection: 'row', alignItems: 'center'},
  info: {flex: 1},
  balanceInput: {width: 120},
});
