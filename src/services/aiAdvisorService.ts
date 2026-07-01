import {RootState} from '../redux/store';
import {AIAnalysisResult, AIRecommendation, ExpenseCategory} from '../models/types';
import {
  getMonthExpenses,
  getTotalCorpus,
  getInvestmentTotal,
  getBudgetUsedPercent,
  sumExpenses,
} from '../utils/calculations';
import {MONTHLY_BUDGET_TOTAL, STARTING_CORPUS} from '../utils/constants';
import {calculateCorpusAtAge, calculateSurvivalScore} from '../utils/projections';
import {getRebalancingSuggestions} from '../utils/calculations';

const clamp = (v: number, min = 0, max = 100) =>
  Math.min(max, Math.max(min, v));

export const analyzeFinances = (state: RootState): AIAnalysisResult => {
  const {expenses, corpus, investment, projection, violations, budget, goals} = state;
  const monthExpenses = getMonthExpenses(expenses.items);
  const monthTotal = sumExpenses(monthExpenses);
  const totalCorpus = getTotalCorpus(corpus);
  const investmentTotal = getInvestmentTotal(investment.allocations);
  const budgetUsed = getBudgetUsedPercent(monthTotal, MONTHLY_BUDGET_TOTAL);

  const income_proxy = MONTHLY_BUDGET_TOTAL * 1.5;
  const savingsRate = clamp(
    ((income_proxy - monthTotal) / income_proxy) * 100,
  );

  const corpusGrowth =
    ((totalCorpus - STARTING_CORPUS) / STARTING_CORPUS) * 100;
  const violationCount = violations.items.length;
  const emergencyGoal = goals.items.find(g => g.type === 'Emergency Fund');
  const emergencyProgress = emergencyGoal
    ? (emergencyGoal.currentAmount / emergencyGoal.targetAmount) * 100
    : 0;

  const corpusAt70 = calculateCorpusAtAge(projection, 70);
  const survivalColor = calculateSurvivalScore(projection);

  const survivalScore = clamp(
    survivalColor === 'green' ? 85 : survivalColor === 'yellow' ? 55 : 25,
  );
  const financialHealthScore = clamp(
    100 -
      budgetUsed * 0.3 -
      violationCount * 5 +
      savingsRate * 0.2 +
      corpusGrowth * 0.1,
  );
  const retirementReadinessScore = clamp(
    (corpusAt70 / (projection.monthlyExpense * 12 * 10)) * 50 +
      emergencyProgress * 0.3,
  );

  const recommendations: AIRecommendation[] = [];
  const insights: string[] = [];

  if (budgetUsed > 100) {
    recommendations.push({
      id: 'reduce-1',
      type: 'reduce_expense',
      priority: 'high',
      title: 'Reduce Monthly Expenses',
      description: `You've used ${budgetUsed.toFixed(0)}% of your ₹18,000 budget. Cut discretionary spending in Entertainment and Food categories.`,
    });
  }

  if (savingsRate < 20) {
    recommendations.push({
      id: 'reduce-2',
      type: 'reduce_expense',
      priority: 'medium',
      title: 'Improve Savings Rate',
      description: `Current savings rate is ${savingsRate.toFixed(1)}%. Aim for at least 20% by reducing non-essential expenses.`,
    });
  }

  if (investmentTotal < totalCorpus * 0.3) {
    recommendations.push({
      id: 'invest-1',
      type: 'increase_investment',
      priority: 'high',
      title: 'Increase Investment Allocation',
      description: 'Less than 30% of corpus is actively invested. Consider increasing SIP contributions.',
    });
  }

  const rebalancing = getRebalancingSuggestions(
    investment.allocations,
    totalCorpus,
  );
  rebalancing
    .filter((r: {action: string}) => r.action !== 'ok')
    .forEach((r: {name: string; action: string; difference: number}, i: number) => {
      recommendations.push({
        id: `rebal-${i}`,
        type: 'rebalance',
        priority: 'medium',
        title: `Rebalance ${r.name}`,
        description:
          r.action === 'increase'
            ? `Increase ${r.name} by ₹${Math.abs(r.difference).toLocaleString('en-IN')} to match target allocation.`
            : `Reduce ${r.name} exposure by ₹${Math.abs(r.difference).toLocaleString('en-IN')}.`,
      });
    });

  if (emergencyProgress < 80) {
    recommendations.push({
      id: 'emergency-1',
      type: 'emergency_fund',
      priority: 'high',
      title: 'Emergency Fund Warning',
      description: `Emergency fund is only ${emergencyProgress.toFixed(0)}% complete. Build to 6 months of expenses (₹${(MONTHLY_BUDGET_TOTAL * 6).toLocaleString('en-IN')}).`,
    });
  }

  insights.push(
    `Monthly expenses: ₹${monthTotal.toLocaleString('en-IN')} (${budgetUsed.toFixed(1)}% of budget)`,
  );
  insights.push(
    `Corpus growth: ${corpusGrowth >= 0 ? '+' : ''}${corpusGrowth.toFixed(1)}% from starting ₹33.78L`,
  );
  insights.push(`Savings rate: ${savingsRate.toFixed(1)}%`);
  insights.push(`Budget violations recorded: ${violationCount}`);

  const topCategory = getTopCategory(monthExpenses);
  if (topCategory) {
    insights.push(`Highest spending: ${topCategory.category} (₹${topCategory.amount.toLocaleString('en-IN')})`);
  }

  return {
    survivalScore,
    financialHealthScore,
    retirementReadinessScore,
    savingsRate,
    recommendations,
    insights,
  };
};

const getTopCategory = (
  expenses: {category: ExpenseCategory; amount: number}[],
): {category: string; amount: number} | null => {
  const map: Record<string, number> = {};
  expenses.forEach(e => {
    map[e.category] = (map[e.category] || 0) + e.amount;
  });
  const entries = Object.entries(map).sort((a, b) => b[1] - a[1]);
  return entries.length
    ? {category: entries[0][0], amount: entries[0][1]}
    : null;
};
