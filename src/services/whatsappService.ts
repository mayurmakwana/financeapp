import Share from 'react-native-share';
import {RootState} from '../redux/store';
import {formatINR} from '../utils/currency';
import {
  getMonthExpenses,
  getTodayExpenses,
  getInvestmentTotal,
  getTotalCorpus,
  sumExpenses,
} from '../utils/calculations';
import {MONTHLY_BUDGET_TOTAL} from '../utils/constants';
import {getAllocationByAssetType} from '../utils/investmentMetrics';

export const formatDailyWhatsAppSummary = (state: RootState): string => {
  const today = sumExpenses(getTodayExpenses(state.expenses.items));
  const limit = state.settings.dailyLimit;
  const remaining = limit - today;

  return `📊 *Financial Freedom Tracker — Daily Summary*
📅 ${new Date().toLocaleDateString('en-IN')}

💰 Today's Expense: ${formatINR(today)}
🎯 Budget Limit: ${formatINR(limit)}
✅ Remaining: ${formatINR(remaining)}
${today > limit ? '⚠️ *Daily limit exceeded!*' : ''}

_Tracked offline with Financial Freedom Tracker_`;
};

export const formatMonthlyWhatsAppSummary = (state: RootState): string => {
  const monthTotal = sumExpenses(getMonthExpenses(state.expenses.items));
  const remaining = MONTHLY_BUDGET_TOTAL - monthTotal;
  const used = (monthTotal / MONTHLY_BUDGET_TOTAL) * 100;

  return `📊 *Financial Freedom Tracker — Monthly Summary*
📅 ${new Date().toLocaleDateString('en-IN', {month: 'long', year: 'numeric'})}

💰 Monthly Expenses: ${formatINR(monthTotal)}
🎯 Monthly Budget: ${formatINR(MONTHLY_BUDGET_TOTAL)}
📈 Budget Used: ${used.toFixed(1)}%
${remaining >= 0 ? '✅' : '⚠️'} Remaining: ${formatINR(remaining)}

_Tracked offline with Financial Freedom Tracker_`;
};

export const formatInvestmentWhatsAppSummary = (state: RootState): string => {
  const corpus = getTotalCorpus(state.corpus);
  const invested = getInvestmentTotal(state.investment.allocations);
  const allocation = getAllocationByAssetType(state.holdings.items);
  const allocLines = Object.entries(allocation)
    .map(([type, val]) => `  • ${type}: ${formatINR(val)}`)
    .join('\n');

  return `📊 *Financial Freedom Tracker — Investment Summary*

💼 Total Corpus: ${formatINR(corpus)}
📈 Portfolio Value: ${formatINR(invested)}
🏦 Holdings: ${state.holdings.items.length} assets

*Allocation:*
${allocLines || '  No holdings tracked'}

_Tracked offline with Financial Freedom Tracker_`;
};

export const shareToWhatsApp = async (message: string): Promise<void> => {
  await Share.shareSingle({
    message,
    social: Share.Social.WHATSAPP,
  } as Parameters<typeof Share.shareSingle>[0]);
};

export const shareText = async (message: string, title: string): Promise<void> => {
  await Share.open({message, title});
};
