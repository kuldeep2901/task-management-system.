import { api } from './client';
import { clearStoredToken } from '../hooks/useAuth';

// Simple global auth error handling.
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err?.response?.status;
    if (status === 401) {
      clearStoredToken();
      // Let caller handle navigation; we also remove token header.
      delete api.defaults.headers.common.Authorization;
    }
    return Promise.reject(err);
  }
);

