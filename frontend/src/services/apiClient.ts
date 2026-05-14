import axios from "axios";
import { auth } from "@/firebase";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000/api";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000
});

// ── Request interceptor ──────────────────────────────────────────────────────
// Attaches Firebase ID token (or custom JWT) to every request.
apiClient.interceptors.request.use(async (config) => {
  // Try Firebase ID token first (primary auth method)
  if (auth?.currentUser) {
    const idToken = await auth.currentUser.getIdToken();
    if (idToken) {
      config.headers.Authorization = `Bearer ${idToken}`;
      return config;
    }
  }

  // Fall back to legacy JWT token from storage
  const token = localStorage.getItem("auth_token") || sessionStorage.getItem("auth_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ── Response interceptor ─────────────────────────────────────────────────────
// Handles 401 (unauthorized), 403 (forbidden), and generic errors globally.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;

      switch (status) {
        case 401:
          // Token expired / invalid — redirect to login
          localStorage.removeItem("auth_token");
          sessionStorage.removeItem("auth_token");
          // Avoid redirect loops: only redirect if not already on /login
          if (window.location.pathname !== "/login") {
            window.location.href = "/login";
          }
          break;

        case 403:
          console.error("Forbidden: insufficient permissions");
          break;

        case 429:
          // Rate limited
          console.warn("Rate limited. Please slow down requests.");
          break;

        default:
          if (status >= 500) {
            console.error(`Server error (${status}):`, data?.message || "Unknown error");
          }
      }
    } else if (error.request) {
      // Network error (no response received)
      console.error("Network error — server may be unreachable");
    }

    return Promise.reject(error);
  }
);