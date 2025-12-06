import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type AuthState = {
    isAuthenticated: boolean;
    username: string | null;
}

const initialState: AuthState = {
    isAuthenticated: false,
    username: null,
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login(state, action: PayloadAction<string>) {
            state.isAuthenticated = true;
            state.username = action.payload
        },
        logout(state) {
            state.isAuthenticated = false
            state.username = null;
        }
    }
})

export const {login, logout} = authSlice.actions;

export default authSlice.reducer;