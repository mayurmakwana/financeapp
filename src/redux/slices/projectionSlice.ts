import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {ProjectionInputs} from '../../models/types';
import {DEFAULT_PROJECTION} from '../../utils/constants';

const projectionSlice = createSlice({
  name: 'projection',
  initialState: DEFAULT_PROJECTION as ProjectionInputs,
  reducers: {
    setProjection: (_state, action: PayloadAction<ProjectionInputs>) =>
      action.payload,
    updateProjectionField: (
      state,
      action: PayloadAction<{field: keyof ProjectionInputs; value: number}>,
    ) => {
      state[action.payload.field] = action.payload.value;
    },
  },
});

export const {setProjection, updateProjectionField} = projectionSlice.actions;
export default projectionSlice.reducer;
