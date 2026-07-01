import React, {useState} from 'react';
import {StyleSheet, View, Alert} from 'react-native';
import {Text, Button, SegmentedButtons, useTheme, Card} from 'react-native-paper';
import {ScreenContainer} from '../components/ScreenContainer';
import {useAppSelector} from '../redux/hooks';
import {useExpenseStats} from '../hooks/useExpenseStats';
import {exportReport} from '../services/exportService';
import {exportPdfReport} from '../services/pdfReportService';
import {formatINR} from '../utils/currency';
import {ReportPeriod, ExportFormat, PdfReportType} from '../models/types';
import {
  getTodayExpenses,
  getMonthExpenses,
  getYearExpenses,
  sumExpenses,
} from '../utils/calculations';

const PDF_REPORTS: {type: PdfReportType; label: string}[] = [
  {type: 'daily', label: 'Daily Report'},
  {type: 'monthly', label: 'Monthly Report'},
  {type: 'yearly', label: 'Yearly Report'},
  {type: 'networth', label: 'Net Worth Report'},
  {type: 'investment', label: 'Investment Report'},
  {type: 'retirement', label: 'Retirement Report'},
];

export const ReportsScreen: React.FC = () => {
  const theme = useTheme();
  const state = useAppSelector(s => s);
  const expenses = state.expenses.items;
  const stats = useExpenseStats();
  const [period, setPeriod] = useState<ReportPeriod>('monthly');

  const periodExpenses =
    period === 'daily'
      ? getTodayExpenses(expenses)
      : period === 'monthly'
        ? getMonthExpenses(expenses)
        : getYearExpenses(expenses);

  const total = sumExpenses(periodExpenses);

  const handleExport = async (format: ExportFormat) => {
    try {
      await exportReport(expenses, period, format);
    } catch {
      Alert.alert('Export', 'Export cancelled or failed');
    }
  };

  const handlePdf = async (type: PdfReportType) => {
    try {
      await exportPdfReport(state, type);
    } catch {
      Alert.alert('PDF', 'Export cancelled or failed');
    }
  };

  return (
    <ScreenContainer>
      <Text variant="headlineSmall" style={styles.heading}>Reports</Text>

      <SegmentedButtons
        value={period}
        onValueChange={v => setPeriod(v as ReportPeriod)}
        buttons={[
          {value: 'daily', label: 'Daily'},
          {value: 'monthly', label: 'Monthly'},
          {value: 'yearly', label: 'Yearly'},
        ]}
        style={styles.segment}
      />

      <Card style={styles.summary} mode="elevated">
        <Card.Content>
          <Text variant="titleMedium" style={{fontWeight: '600'}}>
            {period.charAt(0).toUpperCase() + period.slice(1)} Summary
          </Text>
          <Text variant="headlineMedium" style={{color: theme.colors.primary, fontWeight: '700', marginTop: 8}}>
            {formatINR(total)}
          </Text>
          <Text variant="bodySmall" style={{color: theme.colors.onSurfaceVariant}}>
            {periodExpenses.length} transactions
          </Text>
          {period === 'monthly' ? (
            <Text variant="bodySmall" style={{marginTop: 8}}>
              Budget used: {stats.usedPercent.toFixed(1)}% · Remaining: {formatINR(stats.remaining)}
            </Text>
          ) : null}
        </Card.Content>
      </Card>

      <Text variant="titleMedium" style={styles.section}>Quick Export</Text>
      <View style={styles.exportRow}>
        <Button mode="contained" icon="file-pdf-box" onPress={() => handleExport('pdf')} style={styles.exportBtn}>PDF</Button>
        <Button mode="contained" icon="microsoft-excel" onPress={() => handleExport('excel')} style={styles.exportBtn}>Excel</Button>
        <Button mode="contained" icon="file-delimited" onPress={() => handleExport('csv')} style={styles.exportBtn}>CSV</Button>
      </View>

      <Text variant="titleMedium" style={styles.section}>PDF Reports</Text>
      {PDF_REPORTS.map(r => (
        <Button
          key={r.type}
          mode="outlined"
          icon="file-document"
          onPress={() => handlePdf(r.type)}
          style={styles.pdfBtn}>
          {r.label}
        </Button>
      ))}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heading: {fontWeight: '700', marginBottom: 16},
  segment: {marginBottom: 16},
  summary: {marginBottom: 20},
  section: {fontWeight: '600', marginBottom: 12, marginTop: 8},
  exportRow: {flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginBottom: 16},
  exportBtn: {flex: 1, minWidth: 100},
  pdfBtn: {marginBottom: 8},
});
