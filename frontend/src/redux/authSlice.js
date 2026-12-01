
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    user: null,
    token: localStorage.getItem('token') || null,
    isAuthenticated: !!localStorage.getItem('token'),
    initialized: false,
    loading: false,
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,

    reducers: {
        // Store user details after login
        setCredentials: (state, action) => {
            state.user = action.payload.user;
            state.token = action.payload.token;
            state.isAuthenticated = true;
            state.error = null;

            localStorage.setItem('token', action.payload.token);
        },

        // Update profile details
        updateUser: (state, action) => {
            state.user = { ...action.payload, role: action.payload.role || state.user?.role };
        },

        // Logout user
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            state.error = null;

            localStorage.removeItem('token');
        },

        // Handle loading state
        setLoading: (state, action) => {
            state.loading = action.payload;
        },

        // Handle errors
        setError: (state, action) => {
            state.error = action.payload;
        },
        setInitialized: (state, action) => {
            state.initialized = action.payload;
        },
    },
});

export const {
    setCredentials,
    updateUser,
    logout,
    setLoading,
    setError,
    setInitialized,
} = authSlice.actions;

export default authSlice.reducer;
