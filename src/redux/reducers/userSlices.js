import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	user: null,
	token: "",
};

const userSlice = createSlice({
	name: "user",
	initialState: initialState,
	reducers: {
		clearUser: (state) => {
			state.user = null
		},
		setUserAndToken: (state, action) => {
			state.user = action.payload.user;
			state.token = action.payload.token;
		},
		setToken: (state, action) => {
			state.token = action.payload.token;
		},
		setUser: (state, action) => {
			state.user = action.payload.user;
		},
		clearUserAndToken: (state) => {
			state = {
				user: null,
				token: ""
			};
		},
	}
})
export const { clearUser, setUserAndToken, setUser, setToken, clearUserAndToken } = userSlice.actions;
export const selectUser = (state) => state.user;
export default userSlice.reducer;
