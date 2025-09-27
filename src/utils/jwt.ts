// authUtils.ts

import type { JWTPayload, User } from "../types/auth";


const CLAIMS = {
  nameIdentifier: 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier',
  name: 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name',
  email: 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress',
  role: 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role'
};

export const decodeJWT = (token: string): JWTPayload | null => {
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) throw new Error('Invalid token structure');

    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = atob(base64);
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error('Invalid JWT token:', error);
    return null;
  }
};

export const normalizePayload = (payload: JWTPayload) => ({
  nameIdentifier: payload[CLAIMS.nameIdentifier],
  name: payload[CLAIMS.name],
  email: payload[CLAIMS.email],
  role: payload[CLAIMS.role]?.toLowerCase()
});

export const isTokenExpired = (token: string): boolean => {
  const payload = decodeJWT(token);
  if (!payload) return true;

  const currentTime = Date.now() / 1000;
  return payload.exp < currentTime;
};

export const getUserFromToken = (token: string): User | null => {
  const payload = decodeJWT(token);
  if (!payload) return null;

  const { nameIdentifier, name, email, role } = normalizePayload(payload);

  if (!nameIdentifier || !email || !role) {
    console.warn('Incomplete token payload:', { nameIdentifier, email, role });
    return null;
  }

  if (!['admin', 'professional', 'researcher'].includes(role)) {
    console.warn(`Unsupported role: ${role}`);
    return null;
  }

  return {
    nameIdentifier,
    name,
    email,
    role
  };
};

export const getTokenFromStorage = (): string | null => {
  return localStorage.getItem('authToken');
};

export const setTokenToStorage = (token: string): void => {
  localStorage.setItem('authToken', token);
};

export const removeTokenFromStorage = (): void => {
  localStorage.removeItem('authToken');
};
