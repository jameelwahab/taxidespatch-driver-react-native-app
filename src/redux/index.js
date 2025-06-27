import {configureStore} from '@reduxjs/toolkit';
import userReducer from './reducers/userSlices';
import locationReducer from './reducers/locationSlice';

export const store = configureStore({
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
  reducer: {
    user: userReducer,
    location: locationReducer,
  },
});
