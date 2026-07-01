import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import {Expense, ReportPeriod} from '../models/types';
import {formatINR} from '../utils/currency';
import {formatDisplayDate} from '../utils/date';
import {
  getMonthExpenses,
  getTodayExpenses,
  getYearExpenses,
  sumExpenses,
} from '../utils/calculations';

const getExpensesForPeriod = (
  expenses: Expense[],
  period: ReportPeriod,
): Expense[] => {
  switch (period) {
    case 'daily':
      return getTodayExpenses(expenses);
    case 'monthly':
      return getMonthExpenses(expenses);
    case 'yearly':
      return getYearExpenses(expenses);
  }
};

const expensesToCSV = (expenses: Expense[]): string => {
  const header = 'Date,Category,Description,Amount,Payment Mode,Notes\n';
  const rows = expenses
    .map(
      e =>
        `${e.date},"${e.category}","${e.description}",${e.amount},"${e.paymentMode}","${e.notes || ''}"`,
    )
    .join('\n');
  return header + rows;
};

const expensesToExcel = (expenses: Expense[]): string => {
  const header = 'Date\tCategory\tDescription\tAmount\tPayment Mode\tNotes\n';
  const rows = expenses
    .map(
      e =>
        `${e.date}\t${e.category}\t${e.description}\t${e.amount}\t${e.paymentMode}\t${e.notes || ''}`,
    )
    .join('\n');
  return header + rows;
};

const expensesToPDFHtml = (
  expenses: Expense[],
  period: ReportPeriod,
): string => {
  const total = sumExpenses(expenses);
  const rows = expenses
    .map(
      e =>
        `<tr><td>${formatDisplayDate(e.date)}</td><td>${e.category}</td><td>${e.description}</td><td>${formatINR(e.amount)}</td></tr>`,
    )
    .join('');

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Arial, sans-serif; padding: 20px; }
    h1 { color: #1E3A5F; }
    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
    th { background: #1E3A5F; color: white; }
    .total { font-weight: bold; margin-top: 16px; font-size: 18px; }
  </style>
</head>
<body>
  <h1>Financial Freedom Tracker — ${period.charAt(0).toUpperCase() + period.slice(1)} Report</h1>
  <p>Generated: ${new Date().toLocaleString('en-IN')}</p>
  <table>
    <thead><tr><th>Date</th><th>Category</th><th>Description</th><th>Amount</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <p class="total">Total: ${formatINR(total)}</p>
</body>
</html>`;
};

export const exportReport = async (
  expenses: Expense[],
  period: ReportPeriod,
  format: 'pdf' | 'excel' | 'csv',
): Promise<void> => {
  const periodExpenses = getExpensesForPeriod(expenses, period);
  const timestamp = Date.now();
  let content: string;
  let filename: string;
  let mimeType: string;

  switch (format) {
    case 'csv':
      content = expensesToCSV(periodExpenses);
      filename = `expense-report-${period}-${timestamp}.csv`;
      mimeType = 'text/csv';
      break;
    case 'excel':
      content = expensesToExcel(periodExpenses);
      filename = `expense-report-${period}-${timestamp}.xls`;
      mimeType = 'application/vnd.ms-excel';
      break;
    case 'pdf':
      content = expensesToPDFHtml(periodExpenses, period);
      filename = `expense-report-${period}-${timestamp}.html`;
      mimeType = 'text/html';
      break;
  }

  const path = `${RNFS.CachesDirectoryPath}/${filename}`;
  await RNFS.writeFile(path, content, 'utf8');

  await Share.open({
    title: `${period} Expense Report`,
    url: `file://${path}`,
    type: mimeType,
    filename,
  });
};

export const shareBackup = async (json: string): Promise<void> => {
  const path = `${RNFS.CachesDirectoryPath}/backup-${Date.now()}.json`;
  await RNFS.writeFile(path, json, 'utf8');
  await Share.open({
    title: 'Backup Data',
    url: `file://${path}`,
    type: 'application/json',
    filename: 'financial-freedom-backup.json',
  });
};
