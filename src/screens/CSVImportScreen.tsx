import React, {useState} from 'react';
import {StyleSheet, Alert} from 'react-native';
import {Text, Button, Card} from 'react-native-paper';
import {ScreenContainer} from '../components/ScreenContainer';
import {useAppDispatch} from '../redux/hooks';
import {addExpense} from '../redux/slices/expenseSlice';
import {pickAndImportCSV, toExpenseEntities} from '../services/csvImportService';

export const CSVImportScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const [preview, setPreview] = useState<ReturnType<typeof toExpenseEntities>>([]);
  const [loading, setLoading] = useState(false);

  const handlePick = async () => {
    setLoading(true);
    try {
      const rows = await pickAndImportCSV();
      setPreview(toExpenseEntities(rows));
    } catch {
      Alert.alert('Import', 'No file selected or invalid format');
    } finally {
      setLoading(false);
    }
  };

  const handleImport = () => {
    preview.forEach(e => dispatch(addExpense(e)));
    Alert.alert('Success', `Imported ${preview.length} expenses`);
    setPreview([]);
  };

  return (
    <ScreenContainer>
      <Text variant="headlineSmall" style={styles.heading}>CSV Import</Text>
      <Text variant="bodyMedium" style={styles.desc}>
        Import from CSV, Excel export, or Google Sheets. Columns: Date, Description, Amount [, Category].
        Expenses are auto-categorized by description keywords.
      </Text>
      <Button mode="contained" icon="file-import" onPress={handlePick} loading={loading} style={styles.btn}>
        Pick File
      </Button>
      {preview.length > 0 ? (
        <Card mode="elevated">
          <Card.Content>
            <Text variant="titleMedium">{preview.length} expenses ready</Text>
            {preview.slice(0, 5).map((e, i) => (
              <Text key={i} variant="bodySmall" style={{marginTop: 4}}>
                {e.date} · {e.description} · ₹{e.amount} · {e.category}
              </Text>
            ))}
            {preview.length > 5 ? (
              <Text variant="bodySmall">...and {preview.length - 5} more</Text>
            ) : null}
            <Button mode="contained" onPress={handleImport} style={{marginTop: 12}}>
              Import All
            </Button>
          </Card.Content>
        </Card>
      ) : null}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heading: {fontWeight: '700', marginBottom: 8},
  desc: {marginBottom: 16, opacity: 0.8},
  btn: {marginBottom: 16},
});
