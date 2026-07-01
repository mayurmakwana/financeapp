import {configureStore, combineReducers} from '@reduxjs/toolkit';
import expenseReducer from './slices/expenseSlice';
import budgetReducer from './slices/budgetSlice';
import corpusReducer from './slices/corpusSlice';
import investmentReducer from './slices/investmentSlice';
import holdingsReducer from './slices/holdingsSlice';
import netWorthReducer from './slices/netWorthSlice';
import projectionReducer from './slices/projectionSlice';
import violationReducer from './slices/violationSlice';
import settingsReducer from './slices/settingsSlice';
import accountsReducer from './slices/accountsSlice';
import recurringReducer from './slices/recurringSlice';
import goalsReducer from './slices/goalsSlice';
import {persistStore} from '../database/persistence';
import {AppState} from '../models/types';

const rootReducer = combineReducers({
  expenses: expenseReducer,
  budget: budgetReducer,
  corpus: corpusReducer,
  investment: investmentReducer,
  holdings: holdingsReducer,
  netWorth: netWorthReducer,
  projection: projectionReducer,
  violations: violationReducer,
  settings: settingsReducer,
  accounts: accountsReducer,
  recurring: recurringReducer,
  goals: goalsReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({serializableCheck: false}),
});

export const buildAppState = (state: RootState): AppState => ({
  expenses: state.expenses.items,
  budget: state.budget.categories,
  corpus: state.corpus,
  investments: state.investment.allocations,
  holdings: state.holdings.items,
  netWorth: state.netWorth,
  projection: state.projection,
  violations: state.violations.items,
  settings: state.settings,
  accounts: state.accounts.items,
  recurringExpenses: state.recurring.items,
  goals: state.goals.items,
});

store.subscribe(() => {
  persistStore(buildAppState(store.getState()));
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
