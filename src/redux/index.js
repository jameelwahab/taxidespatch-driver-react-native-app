import { configureStore } from '@reduxjs/toolkit'
import userReducer from "./reducers/userSlices"



export const store = configureStore({
	middleware: (getDefaultMiddleware) => getDefaultMiddleware({
		serializableCheck: false
	}),
	reducer: {
		user: userReducer,
	},
})
