import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {BudgetCategory} from '../../models/types';
import {DEFAULT_BUDGET} from '../../utils/constants';

interface BudgetState {
  categories: BudgetCategory[];
}

const initialState: BudgetState = {
  categories: DEFAULT_BUDGET,
};

const budgetSlice = createSlice({
  name: 'budget',
  initialState,
  reducers: {
    setBudget: (state, action: PayloadAction<BudgetCategory[]>) => {
      state.categories = action.payload;
    },
    updateBudgetCategory: (
      state,
      action: PayloadAction<{category: string; budget: number}>,
    ) => {
      const item = state.categories.find(
        c => c.category === action.payload.category,
      );
      if (item) {
        item.budget = action.payload.budget;
      }
    },
  },
});

export const {setBudget, updateBudgetCategory} = budgetSlice.actions;
export default budgetSlice.reducer;
