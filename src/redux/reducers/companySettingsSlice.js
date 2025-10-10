import {createSlice} from '@reduxjs/toolkit';

const initialState = {};

const companySettingsSlice = createSlice({
  name: 'companySettings',
  initialState,
  reducers: {
    setCompanySettings: (state, action) => {
      Object.assign(state, action.payload);
    },
  },
});

export const {setCompanySettings} = companySettingsSlice.actions;
export const selectCompanySettings = state => state.companySettings;
export default companySettingsSlice.reducer;
