import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {CorpusBreakdown} from '../../models/types';
import {defaultCorpus} from '../../models/sampleData';

const corpusSlice = createSlice({
  name: 'corpus',
  initialState: defaultCorpus as CorpusBreakdown,
  reducers: {
    setCorpus: (_state, action: PayloadAction<CorpusBreakdown>) =>
      action.payload,
    updateCorpusField: (
      state,
      action: PayloadAction<{field: keyof CorpusBreakdown; value: number}>,
    ) => {
      state[action.payload.field] = action.payload.value;
    },
  },
});

export const {setCorpus, updateCorpusField} = corpusSlice.actions;
export default corpusSlice.reducer;
