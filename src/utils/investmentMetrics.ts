import {differenceInDays, parseISO} from 'date-fns';
import {InvestmentHolding} from '../models/types';

export const calculateGainLoss = (holding: InvestmentHolding): number =>
  holding.currentValue - holding.investedAmount;

export const calculateGainLossPercent = (holding: InvestmentHolding): number =>
  holding.investedAmount > 0
    ? ((holding.currentValue - holding.investedAmount) / holding.investedAmount) * 100
    : 0;

export const calculateCAGR = (holding: InvestmentHolding): number => {
  const days = differenceInDays(new Date(), parseISO(holding.investmentDate));
  if (days <= 0 || holding.investedAmount <= 0) {
    return 0;
  }
  const years = days / 365.25;
  const ratio = holding.currentValue / holding.investedAmount;
  return (Math.pow(ratio, 1 / years) - 1) * 100;
};

/** Newton-Raphson XIRR for irregular cashflows */
export const calculateXIRR = (
  holdings: InvestmentHolding[],
  guess = 0.1,
): number => {
  const flows: {date: Date; amount: number}[] = [];
  holdings.forEach(h => {
    flows.push({date: parseISO(h.investmentDate), amount: -h.investedAmount});
    flows.push({date: new Date(), amount: h.currentValue});
  });
  if (flows.length < 2) {
    return 0;
  }

  const xnpv = (rate: number): number =>
    flows.reduce((sum, f) => {
      const days = differenceInDays(f.date, flows[0].date);
      return sum + f.amount / Math.pow(1 + rate, days / 365);
    }, 0);

  let rate = guess;
  for (let i = 0; i < 50; i++) {
    const f = xnpv(rate);
    const fPrime =
      xnpv(rate + 0.0001) - f !== 0 ? (xnpv(rate + 0.0001) - f) / 0.0001 : 1;
    const newRate = rate - f / fPrime;
    if (Math.abs(newRate - rate) < 1e-6) {
      return newRate * 100;
    }
    rate = newRate;
  }
  return rate * 100;
};

export const getAllocationByAssetType = (
  holdings: InvestmentHolding[],
): Record<string, number> => {
  const map: Record<string, number> = {};
  holdings.forEach(h => {
    map[h.assetType] = (map[h.assetType] || 0) + h.currentValue;
  });
  return map;
};
