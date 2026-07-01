import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import {RootState} from '../redux/store';
import {PdfReportType} from '../models/types';
import {formatINR} from '../utils/currency';
import {
  getMonthExpenses,
  getTodayExpenses,
  getYearExpenses,
  getNetWorth,
  getTotalAssets,
  getTotalLiabilities,
  getTotalCorpus,
  sumExpenses,
} from '../utils/calculations';
import {analyzeFinances} from './aiAdvisorService';
import {calculateCorpusAtAge} from '../utils/projections';
import {calculateXIRR, calculateGainLoss} from '../utils/investmentMetrics';

const reportStyles = `
  body { font-family: 'Segoe UI', Arial, sans-serif; padding: 24px; color: #1E293B; }
  h1 { color: #1E3A5F; border-bottom: 2px solid #1E3A5F; padding-bottom: 8px; }
  h2 { color: #334155; margin-top: 24px; }
  table { width: 100%; border-collapse: collapse; margin: 16px 0; }
  th { background: #1E3A5F; color: white; padding: 10px; text-align: left; }
  td { border: 1px solid #E2E8F0; padding: 8px; }
  tr:nth-child(even) { background: #F8FAFC; }
  .score { font-size: 28px; font-weight: bold; color: #1E3A5F; }
  .footer { margin-top: 32px; color: #94A3B8; font-size: 12px; }
`;

const buildExpenseTable = (
  expenses: {date: string; category: string; description: string; amount: number}[],
): string => {
  const rows = expenses
    .map(
      e =>
        `<tr><td>${e.date}</td><td>${e.category}</td><td>${e.description}</td><td>${formatINR(e.amount)}</td></tr>`,
    )
    .join('');
  return `<table><thead><tr><th>Date</th><th>Category</th><th>Description</th><th>Amount</th></tr></thead><tbody>${rows}</tbody></table>`;
};

export const generatePdfHtml = (
  state: RootState,
  type: PdfReportType,
): string => {
  const now = new Date().toLocaleString('en-IN');
  let title = '';
  let body = '';

  switch (type) {
    case 'daily': {
      title = 'Daily Expense Report';
      const expenses = getTodayExpenses(state.expenses.items);
      body = `<p>Total: <strong>${formatINR(sumExpenses(expenses))}</strong></p>${buildExpenseTable(expenses)}`;
      break;
    }
    case 'monthly': {
      title = 'Monthly Expense Report';
      const expenses = getMonthExpenses(state.expenses.items);
      body = `<p>Total: <strong>${formatINR(sumExpenses(expenses))}</strong></p>${buildExpenseTable(expenses)}`;
      break;
    }
    case 'yearly': {
      title = 'Yearly Expense Report';
      const expenses = getYearExpenses(state.expenses.items);
      body = `<p>Total: <strong>${formatINR(sumExpenses(expenses))}</strong></p>${buildExpenseTable(expenses)}`;
      break;
    }
    case 'networth': {
      title = 'Net Worth Report';
      const assets = getTotalAssets(state.netWorth);
      const liabilities = getTotalLiabilities(state.netWorth);
      const net = getNetWorth(state.netWorth);
      body = `<p>Assets: ${formatINR(assets)}</p><p>Liabilities: ${formatINR(liabilities)}</p><p>Net Worth: <strong>${formatINR(net)}</strong></p>`;
      break;
    }
    case 'investment': {
      title = 'Investment Report';
      const xirr = calculateXIRR(state.holdings.items);
      const rows = state.holdings.items
        .map(h => {
          const gl = calculateGainLoss(h);
          return `<tr><td>${h.name}</td><td>${h.assetType}</td><td>${formatINR(h.investedAmount)}</td><td>${formatINR(h.currentValue)}</td><td>${formatINR(gl)}</td></tr>`;
        })
        .join('');
      body = `<p>Portfolio XIRR: <strong>${xirr.toFixed(2)}%</strong></p><table><thead><tr><th>Name</th><th>Type</th><th>Invested</th><th>Current</th><th>G/L</th></tr></thead><tbody>${rows}</tbody></table>`;
      break;
    }
    case 'retirement': {
      title = 'Retirement Projection Report';
      const analysis = analyzeFinances(state);
      const at60 = calculateCorpusAtAge(state.projection, 60);
      const at70 = calculateCorpusAtAge(state.projection, 70);
      body = `
        <p class="score">Survival Score: ${analysis.survivalScore}/100</p>
        <p>Financial Health: ${analysis.financialHealthScore}/100</p>
        <p>Retirement Readiness: ${analysis.retirementReadinessScore}/100</p>
        <p>Corpus at 60: ${formatINR(at60)}</p>
        <p>Corpus at 70: ${formatINR(at70)}</p>
      `;
      break;
    }
  }

  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${reportStyles}</style></head>
    <body><h1>${title}</h1><p>Generated: ${now}</p>${body}
    <p class="footer">Financial Freedom Tracker — Confidential</p></body></html>`;
};

export const exportPdfReport = async (
  state: RootState,
  type: PdfReportType,
): Promise<void> => {
  const html = generatePdfHtml(state, type);
  const filename = `fft-${type}-report-${Date.now()}.html`;
  const path = `${RNFS.CachesDirectoryPath}/${filename}`;
  await RNFS.writeFile(path, html, 'utf8');
  await Share.open({
    title: `${type} Report`,
    url: `file://${path}`,
    type: 'text/html',
    filename,
  });
};
