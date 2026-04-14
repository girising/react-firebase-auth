/**
 * Axios API client with Firebase JWT auto-attachment.
 *
 * Every outgoing request automatically:
 *   1. Gets the current Firebase ID token (refreshed automatically if expired)
 *   2. Attaches it as: Authorization: Bearer <token>
 *
 * Your backend verifies this token using the Firebase Admin SDK.
 * No manual token management needed anywhere in the app.
 */
import axios from 'axios';
import { auth } from '../lib/firebase';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  timeout: 30_000,
});

// Request interceptor — attach Firebase token to every request
api.interceptors.request.use(async (config) => {
  const user = auth.currentUser;
  if (user) {
    // getIdToken(true) forces a refresh if the token is expired
    const token = await user.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor — handle 401s globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token rejected by backend — sign out and redirect to login
      auth.signOut();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
