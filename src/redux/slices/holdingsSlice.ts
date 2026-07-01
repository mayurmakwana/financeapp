import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {v4 as uuidv4} from 'uuid';
import {InvestmentHolding} from '../../models/types';
import {DEFAULT_HOLDINGS} from '../../models/advancedSampleData';

interface HoldingsState {
  items: InvestmentHolding[];
}

const holdingsSlice = createSlice({
  name: 'holdings',
  initialState: {items: DEFAULT_HOLDINGS} as HoldingsState,
  reducers: {
    setHoldings: (state, action: PayloadAction<InvestmentHolding[]>) => {
      state.items = action.payload;
    },
    addHolding: (
      state,
      action: PayloadAction<Omit<InvestmentHolding, 'id' | 'createdAt' | 'updatedAt'>>,
    ) => {
      const now = new Date().toISOString();
      state.items.push({
        ...action.payload,
        id: uuidv4(),
        createdAt: now,
        updatedAt: now,
      });
    },
    updateHolding: (state, action: PayloadAction<InvestmentHolding>) => {
      const idx = state.items.findIndex(h => h.id === action.payload.id);
      if (idx !== -1) {
        state.items[idx] = {
          ...action.payload,
          updatedAt: new Date().toISOString(),
        };
      }
    },
    deleteHolding: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(h => h.id !== action.payload);
    },
  },
});

export const {setHoldings, addHolding, updateHolding, deleteHolding} =
  holdingsSlice.actions;
export default holdingsSlice.reducer;
