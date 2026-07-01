import {ProjectionInputs, ProjectionMilestone, SurvivalScore} from '../models/types';

export const calculateCorpusAtAge = (
  inputs: ProjectionInputs,
  targetAge: number,
): number => {
  const years = targetAge - inputs.currentAge;
  if (years <= 0) {
    return inputs.corpus;
  }

  const monthlyReturn = inputs.expectedReturn / 100 / 12;
  const monthlyInflation = inputs.inflation / 100 / 12;
  const months = years * 12;

  let corpus = inputs.corpus;
  let monthlyExpense = inputs.monthlyExpense;

  for (let m = 0; m < months; m++) {
    corpus = corpus * (1 + monthlyReturn) - monthlyExpense;
    if (m % 12 === 11) {
      monthlyExpense *= 1 + inputs.inflation / 100;
    }
    if (corpus <= 0) {
      return 0;
    }
  }

  return Math.max(0, corpus);
};

export const getProjectionMilestones = (
  inputs: ProjectionInputs,
): ProjectionMilestone[] => {
  const ages = [40, 50, 60, 70].filter(a => a >= inputs.currentAge);
  return ages.map(age => ({
    age,
    corpus: calculateCorpusAtAge(inputs, age),
    yearsRemaining: age - inputs.currentAge,
  }));
};

export const calculateSurvivalScore = (
  inputs: ProjectionInputs,
): SurvivalScore => {
  const corpusAt60 = calculateCorpusAtAge(inputs, 60);
  const corpusAt70 = calculateCorpusAtAge(inputs, 70);
  const annualExpense = inputs.monthlyExpense * 12;

  if (corpusAt70 >= annualExpense * 10) {
    return 'green';
  }
  if (corpusAt60 >= annualExpense * 5) {
    return 'yellow';
  }
  return 'red';
};

export const getSurvivalLabel = (score: SurvivalScore): string => {
  switch (score) {
    case 'green':
      return 'Strong — Corpus likely sustains to 70+';
    case 'yellow':
      return 'Moderate — Review expenses & returns';
    case 'red':
      return 'At Risk — Corpus may deplete early';
  }
};

export const getProjectionSeries = (
  inputs: ProjectionInputs,
  endAge = 70,
): {age: number; corpus: number}[] => {
  const series: {age: number; corpus: number}[] = [];
  for (let age = inputs.currentAge; age <= endAge; age++) {
    series.push({age, corpus: calculateCorpusAtAge(inputs, age)});
  }
  return series;
};
