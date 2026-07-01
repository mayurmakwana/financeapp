import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {v4 as uuidv4} from 'uuid';
import {FinancialGoal} from '../../models/types';
import {DEFAULT_GOALS} from '../../models/advancedSampleData';

interface GoalsState {
  items: FinancialGoal[];
}

const goalsSlice = createSlice({
  name: 'goals',
  initialState: {items: DEFAULT_GOALS} as GoalsState,
  reducers: {
    setGoals: (state, action: PayloadAction<FinancialGoal[]>) => {
      state.items = action.payload;
    },
    addGoal: (
      state,
      action: PayloadAction<Omit<FinancialGoal, 'id' | 'createdAt'>>,
    ) => {
      state.items.push({
        ...action.payload,
        id: uuidv4(),
        createdAt: new Date().toISOString(),
      });
    },
    updateGoal: (state, action: PayloadAction<FinancialGoal>) => {
      const idx = state.items.findIndex(g => g.id === action.payload.id);
      if (idx !== -1) {
        state.items[idx] = action.payload;
      }
    },
    deleteGoal: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(g => g.id !== action.payload);
    },
    updateGoalProgress: (
      state,
      action: PayloadAction<{id: string; currentAmount: number}>,
    ) => {
      const goal = state.items.find(g => g.id === action.payload.id);
      if (goal) {
        goal.currentAmount = action.payload.currentAmount;
      }
    },
  },
});

export const {setGoals, addGoal, updateGoal, deleteGoal, updateGoalProgress} =
  goalsSlice.actions;
export default goalsSlice.reducer;
