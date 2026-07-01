import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {v4 as uuidv4} from 'uuid';
import {FinancialAccount} from '../../models/types';
import {DEFAULT_ACCOUNTS} from '../../models/advancedSampleData';

interface AccountsState {
  items: FinancialAccount[];
}

const accountsSlice = createSlice({
  name: 'accounts',
  initialState: {items: DEFAULT_ACCOUNTS} as AccountsState,
  reducers: {
    setAccounts: (state, action: PayloadAction<FinancialAccount[]>) => {
      state.items = action.payload;
    },
    addAccount: (
      state,
      action: PayloadAction<Omit<FinancialAccount, 'id' | 'createdAt'>>,
    ) => {
      state.items.push({
        ...action.payload,
        id: uuidv4(),
        createdAt: new Date().toISOString(),
      });
    },
    updateAccount: (state, action: PayloadAction<FinancialAccount>) => {
      const idx = state.items.findIndex(a => a.id === action.payload.id);
      if (idx !== -1) {
        state.items[idx] = action.payload;
      }
    },
    deleteAccount: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(a => a.id !== action.payload);
    },
    updateAccountBalance: (
      state,
      action: PayloadAction<{id: string; balance: number}>,
    ) => {
      const acc = state.items.find(a => a.id === action.payload.id);
      if (acc) {
        acc.balance = action.payload.balance;
      }
    },
  },
});

export const {
  setAccounts,
  addAccount,
  updateAccount,
  deleteAccount,
  updateAccountBalance,
} = accountsSlice.actions;
export default accountsSlice.reducer;
