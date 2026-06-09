import { useEffect } from "react";
import { useAuthStore } from "@/state/authStore";
import { Log } from "@/middleware/logging";

export function useAuth() {
  const { isAuthenticated, isLoading, error, login, logout, hydrateFromStorage } = useAuthStore();

  useEffect(() => {
    hydrateFromStorage();
    Log("frontend", "debug", "hook", "useAuth mounted, hydrated auth state");
  }, []);

  return { isAuthenticated, isLoading, error, login, logout };
}