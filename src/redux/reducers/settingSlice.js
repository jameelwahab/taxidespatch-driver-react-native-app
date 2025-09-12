import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  privacyURL: '',
  termsURL: '',
  companySettings: null,
};

const settingSlice = createSlice({
  name: 'settings',
  initialState: initialState,
  reducers: {
    setSettings: (state, action) => {
      console.log(action.payload);
      state.privacyURL = action.payload?.privacyURL;
      state.termsURL = action.payload?.termsURL;
      state.companySettings = action.payload.companySettings;
    },
  },
});
export const {setSettings} = settingSlice.actions;
export const selectSettings = state => state.settings;
export default settingSlice.reducer;
