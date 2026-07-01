import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {v4 as uuidv4} from 'uuid';
import {RecurringExpense} from '../../models/types';
import {DEFAULT_RECURRING} from '../../models/advancedSampleData';

interface RecurringState {
  items: RecurringExpense[];
}

const recurringSlice = createSlice({
  name: 'recurring',
  initialState: {items: DEFAULT_RECURRING} as RecurringState,
  reducers: {
    setRecurringExpenses: (state, action: PayloadAction<RecurringExpense[]>) => {
      state.items = action.payload;
    },
    addRecurring: (
      state,
      action: PayloadAction<Omit<RecurringExpense, 'id' | 'createdAt'>>,
    ) => {
      state.items.push({
        ...action.payload,
        id: uuidv4(),
        createdAt: new Date().toISOString(),
      });
    },
    updateRecurring: (state, action: PayloadAction<RecurringExpense>) => {
      const idx = state.items.findIndex(r => r.id === action.payload.id);
      if (idx !== -1) {
        state.items[idx] = action.payload;
      }
    },
    deleteRecurring: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(r => r.id !== action.payload);
    },
    markRecurringProcessed: (
      state,
      action: PayloadAction<{id: string; nextDueDate: string; lastProcessedDate: string}>,
    ) => {
      const item = state.items.find(r => r.id === action.payload.id);
      if (item) {
        item.nextDueDate = action.payload.nextDueDate;
        item.lastProcessedDate = action.payload.lastProcessedDate;
      }
    },
  },
});

export const {
  setRecurringExpenses,
  addRecurring,
  updateRecurring,
  deleteRecurring,
  markRecurringProcessed,
} = recurringSlice.actions;
export default recurringSlice.reducer;
