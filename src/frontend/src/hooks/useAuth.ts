import { useInternetIdentity } from "@caffeineai/core-infrastructure";

export interface AuthState {
  isAuthenticated: boolean;
  principal: string | null;
  login: () => void;
  logout: () => void;
  isLoading: boolean;
}

/**
 * Thin wrapper around the core-infrastructure Internet Identity hook.
 * Returns a stable, typed auth state for use across the app.
 */
export function useAuth(): AuthState {
  const {
    identity,
    login,
    clear,
    loginStatus,
    isAuthenticated,
    isInitializing,
    isLoggingIn,
  } = useInternetIdentity();

  const principal = identity?.getPrincipal().toText() ?? null;
  const isLoading =
    isInitializing || isLoggingIn || loginStatus === "logging-in";

  return {
    isAuthenticated,
    principal,
    login,
    logout: clear,
    isLoading,
  };
}
