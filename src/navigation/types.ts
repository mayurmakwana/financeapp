import {Expense} from '../models/types';

export type RootStackParamList = {
  MainTabs: undefined;
  ExpenseForm: {expense?: Expense};
};

export type MainTabParamList = {
  Dashboard: undefined;
  Expenses: undefined;
  Budget: undefined;
  Corpus: undefined;
  More: undefined;
};

export type MoreStackParamList = {
  MoreMenu: undefined;
  AIAdvisor: undefined;
  Investment: undefined;
  InvestmentTracker: undefined;
  Projection: undefined;
  SWPPlanner: undefined;
  NetWorth: undefined;
  Reports: undefined;
  Analytics: undefined;
  Goals: undefined;
  Accounts: undefined;
  Recurring: undefined;
  CSVImport: undefined;
  WhatsApp: undefined;
  Settings: undefined;
};
