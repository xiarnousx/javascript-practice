import { createSlice } from '@reduxjs/toolkit';
import { authApi } from './api/authApi';

const initialState = {
    user: null,
    isAuthenticated: false,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers:{},
    extraReducers: (builder) => {
        const authed = (state, { payload }) => {
            state.user = payload.user ?? payload;
            state.isAuthenticated = true;
        };
        builder.addMatcher(authApi.endpoints.login.matchFulfilled, authed);
        builder.addMatcher(authApi.endpoints.getMe.matchFulfilled, authed);
        builder.addMatcher(authApi.endpoints.logout.matchFulfilled, () => initialState);
        builder.addMatcher(authApi.endpoints.getMe.matchRejected, () => initialState);
    }
});

export default authSlice.reducer;