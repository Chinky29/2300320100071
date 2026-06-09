import { create } from "zustand";
import { loginWithStoredCredentials } from "@/api/authApi";
import { Log } from "@/middleware/logging";

export const useAuthStore = create((set) => ({
  accessToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  hydrateFromStorage: () => {
    if (typeof window === "undefined") return;
    const token = localStorage.getItem("access_token");
    if (token) {
      set({ accessToken: token, isAuthenticated: true });
      Log("frontend", "debug", "auth", "Auth state hydrated from localStorage");
    }
  },

  login: async () => {
    set({ isLoading: true, error: null });
    Log("frontend", "info", "auth", "Login attempt started");
    try {
      const token = await loginWithStoredCredentials();
      set({ accessToken: token, isAuthenticated: true, isLoading: false });
      Log("frontend", "info", "auth", "User authenticated successfully");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Login failed";
      set({ error: message, isLoading: false });
      Log("frontend", "error", "auth", `Login failed: ${message}`);
    }
  },

  logout: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("access_token");
      localStorage.removeItem("token_expires_in");
    }
    set({ accessToken: null, isAuthenticated: false });
    Log("frontend", "info", "auth", "User logged out");
  },
}));