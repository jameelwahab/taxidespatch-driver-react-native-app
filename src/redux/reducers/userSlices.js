import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	user: null,
	token: "",
	socket: null,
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
		setSocket: (state, action) => {
			console.log(action,'setSocket action payload');
			state.socket = action.payload;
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
				token: "",
				socket: null,
			};
		},
	}
})
export const { clearUser, setUserAndToken, setUser,setSocket, setToken, clearUserAndToken } = userSlice.actions;
export const selectUser = (state) => state.user;
export default userSlice.reducer;
