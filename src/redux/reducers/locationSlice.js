import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  currLocation: null,
  watchId: null,
};

const locationSlice = createSlice({
  name: 'location',
  initialState: initialState,
  reducers: {
    setCurrLocation: (state, action) => {
      state.currLocation = action.payload;
    },
    setWatchId: (state, action) => {
      state.watchId = action.payload;
    },
  },
});
export const {setCurrLocation, setWatchId} = locationSlice.actions;
export const selectCurrLocation = state => state.location;
export default locationSlice.reducer;
