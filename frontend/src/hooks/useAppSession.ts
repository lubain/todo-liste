import { useAuth } from "./useAuth";

export function useAppSession() {
  const { user, loading, login, register, logout } = useAuth();

  return {
    loading,
    isAuthenticated: Boolean(user),
    userName: user?.name ?? "",
    login,
    register,
    logout,
  };
}
