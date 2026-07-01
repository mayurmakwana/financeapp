import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {v4 as uuidv4} from 'uuid';
import {DailyViolation} from '../../models/types';

interface ViolationState {
  items: DailyViolation[];
}

const initialState: ViolationState = {
  items: [],
};

const violationSlice = createSlice({
  name: 'violations',
  initialState,
  reducers: {
    setViolations: (state, action: PayloadAction<DailyViolation[]>) => {
      state.items = action.payload;
    },
    addViolation: (
      state,
      action: PayloadAction<{date: string; amount: number; limit: number}>,
    ) => {
      const exists = state.items.some(v => v.date === action.payload.date);
      if (!exists) {
        state.items.unshift({
          id: uuidv4(),
          date: action.payload.date,
          amount: action.payload.amount,
          limit: action.payload.limit,
          timestamp: new Date().toISOString(),
        });
      }
    },
  },
});

export const {setViolations, addViolation} = violationSlice.actions;
export default violationSlice.reducer;
