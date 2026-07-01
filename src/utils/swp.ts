import {SWPInputs, SWPResult} from '../models/types';
import {calculateCorpusAtAge} from './projections';
import {format} from 'date-fns';

export const calculateSWP = (inputs: SWPInputs): SWPResult => {
  const monthlyReturn = inputs.expectedReturn / 100 / 12;
  const monthlyInflation = inputs.inflation / 100 / 12;

  const corpusAt60 = calculateCorpusAtAge(
    {
      currentAge: inputs.currentAge,
      corpus: inputs.corpus,
      monthlyExpense: inputs.monthlyWithdrawal,
      expectedReturn: inputs.expectedReturn,
      inflation: inputs.inflation,
    },
    60,
  );

  const corpusAt70 = calculateCorpusAtAge(
    {
      currentAge: inputs.currentAge,
      corpus: inputs.corpus,
      monthlyExpense: inputs.monthlyWithdrawal,
      expectedReturn: inputs.expectedReturn,
      inflation: inputs.inflation,
    },
    70,
  );

  let corpus = inputs.corpus;
  let withdrawal = inputs.monthlyWithdrawal;
  let months = 0;
  const maxMonths = 50 * 12;

  while (corpus > 0 && months < maxMonths) {
    corpus = corpus * (1 + monthlyReturn) - withdrawal;
    withdrawal *= 1 + monthlyInflation;
    months++;
    if (corpus <= 0) {
      break;
    }
  }

  const exhaustionDate =
    months < maxMonths
      ? format(
          new Date(Date.now() + months * 30 * 24 * 60 * 60 * 1000),
          'yyyy-MM-dd',
        )
      : null;

  const annualReturn = inputs.expectedReturn / 100;
  const safeWithdrawalRate = annualReturn > 0 ? Math.min(annualReturn * 0.7, 0.04) * 100 : 3.5;
  const monthlySustainable = (inputs.corpus * (safeWithdrawalRate / 100)) / 12;

  return {
    corpusAt60,
    corpusAt70,
    exhaustionDate,
    safeWithdrawalRate,
    monthlySustainable,
  };
};
