import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {v4 as uuidv4} from 'uuid';
import {Expense} from '../../models/types';
import {sampleExpenses} from '../../models/sampleData';

interface ExpenseState {
  items: Expense[];
}

const initialState: ExpenseState = {
  items: sampleExpenses,
};

const expenseSlice = createSlice({
  name: 'expenses',
  initialState,
  reducers: {
    setExpenses: (state, action: PayloadAction<Expense[]>) => {
      state.items = action.payload;
    },
    addExpense: (
      state,
      action: PayloadAction<Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>>,
    ) => {
      const now = new Date().toISOString();
      state.items.unshift({
        ...action.payload,
        id: uuidv4(),
        createdAt: now,
        updatedAt: now,
      });
    },
    updateExpense: (state, action: PayloadAction<Expense>) => {
      const index = state.items.findIndex(e => e.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = {
          ...action.payload,
          updatedAt: new Date().toISOString(),
        };
      }
    },
    deleteExpense: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(e => e.id !== action.payload);
    },
  },
});

export const {setExpenses, addExpense, updateExpense, deleteExpense} =
  expenseSlice.actions;
export default expenseSlice.reducer;
