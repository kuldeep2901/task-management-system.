import { useMemo } from 'react';

const TOKEN_KEY = 'task_manager_token';

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearStoredToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function useAuth() {
  const token = useMemo(() => getStoredToken(), []);
  return { token };
}

