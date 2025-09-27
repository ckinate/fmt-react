import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthState, User } from "../../types/auth";
import { getTokenFromStorage, getUserFromToken, isTokenExpired, removeTokenFromStorage, setTokenToStorage } from "../../utils/jwt";
import type { UserSignupData } from "../../types/SignUpFormData";


const initialState: AuthState = {
   signupData: null,
  isEmailVerificationPending: false,
  isAuthenticated: false,
  user: null,
  token: null,
  loading: false,
  error: null,
};

// Initialize state from localStorage if token exists and is valid
const initializeAuth = (): AuthState => {
  const token = getTokenFromStorage();
  
  if (token && !isTokenExpired(token)) {
    const user = getUserFromToken(token);
    if (user) {
      return {
        ...initialState,
        isAuthenticated: true,
        user,
        token,
      };
    }
  }
  
  // Clean up invalid token
  if (token) {
    removeTokenFromStorage();
  }
  
  return initialState;
};

const authSlice = createSlice({
  name: 'auth',
  initialState: initializeAuth(),
  reducers: {
    setSignupData: (state, action: PayloadAction<UserSignupData>) => {
      state.signupData = action.payload;
      state.isEmailVerificationPending = true;
    },
    clearSignupData: (state) => {
      state.signupData = null;
      state.isEmailVerificationPending = false;
    },
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action: PayloadAction<{ token: string; user: User }>) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.error = null;
       state.signupData = null;
      state.isEmailVerificationPending = false;
      
      // Store token in localStorage
      setTokenToStorage(action.payload.token);
    },
    
    loginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
      state.error = action.payload;
       state.signupData = null;
      state.isEmailVerificationPending = false;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
      state.error = null;
      state.loading = false;
       state.signupData = null;
       state.isEmailVerificationPending = false;
      
      // Remove token from localStorage
      removeTokenFromStorage();
    },
     setEmailVerificationStatus: (state, action: PayloadAction<boolean>) => {
      state.isEmailVerificationPending = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, clearError,setSignupData, clearSignupData,  setEmailVerificationStatus  } = authSlice.actions;
export default authSlice.reducer;



// Selectors
// export const selectSignupData = (state: { auth: AuthState }) => state.auth.signupData;
// export const selectIsEmailVerificationPending = (state: { auth: AuthState }) => state.auth.isEmailVerificationPending;
// export const selectUser = (state: { auth: AuthState }) => state.auth.user;
// export const selectIsAuthenticated = (state: { auth: AuthState }) => state.auth.isAuthenticated;