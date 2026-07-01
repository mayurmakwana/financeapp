import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {InvestmentAllocation} from '../../models/types';
import {DEFAULT_INVESTMENTS} from '../../utils/constants';

interface InvestmentState {
  allocations: InvestmentAllocation[];
}

const initialState: InvestmentState = {
  allocations: DEFAULT_INVESTMENTS,
};

const investmentSlice = createSlice({
  name: 'investment',
  initialState,
  reducers: {
    setInvestments: (state, action: PayloadAction<InvestmentAllocation[]>) => {
      state.allocations = action.payload;
    },
    updateInvestment: (
      state,
      action: PayloadAction<{name: string; actualAmount: number}>,
    ) => {
      const item = state.allocations.find(
        a => a.name === action.payload.name,
      );
      if (item) {
        item.actualAmount = action.payload.actualAmount;
      }
    },
  },
});

export const {setInvestments, updateInvestment} = investmentSlice.actions;
export default investmentSlice.reducer;
