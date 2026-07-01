import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {NetWorth} from '../../models/types';
import {defaultNetWorth} from '../../models/sampleData';

const netWorthSlice = createSlice({
  name: 'netWorth',
  initialState: defaultNetWorth as NetWorth,
  reducers: {
    setNetWorth: (_state, action: PayloadAction<NetWorth>) => action.payload,
    updateAsset: (
      state,
      action: PayloadAction<{
        field: keyof NetWorth['assets'];
        value: number;
      }>,
    ) => {
      state.assets[action.payload.field] = action.payload.value;
    },
    updateLiability: (
      state,
      action: PayloadAction<{
        field: keyof NetWorth['liabilities'];
        value: number;
      }>,
    ) => {
      state.liabilities[action.payload.field] = action.payload.value;
    },
  },
});

export const {setNetWorth, updateAsset, updateLiability} =
  netWorthSlice.actions;
export default netWorthSlice.reducer;
