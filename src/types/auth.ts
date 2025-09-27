import type { UserSignupData } from "./SignUpFormData";

// types/auth.ts
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface User {
  nameIdentifier: string;
  name: string;
  email: string;
  role: UserRole;
}

export type UserRole = 'admin' | 'professional' | 'researcher';

export interface JWTPayload {
  [key: string]: any;
  exp: number;
}

export interface User {
  nameIdentifier: string;
  name: string;
  email: string;
  role: 'admin' | 'professional' | 'researcher';
}

export interface AuthState {
  signupData: UserSignupData | null;
  isEmailVerificationPending: boolean;
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}