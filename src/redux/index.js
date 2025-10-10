import {configureStore} from '@reduxjs/toolkit';
import userReducer from './reducers/userSlices';
import locationReducer from './reducers/locationSlice';
import settingReducer from './reducers/settingSlice';
import companySettingReducre from './reducers/companySettingsSlice';

export const store = configureStore({
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
  reducer: {
    user: userReducer,
    location: locationReducer,
    settings: settingReducer,
    companySettings: companySettingReducre,
  },
});
