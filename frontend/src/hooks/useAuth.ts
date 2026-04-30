import { useEffect } from "react";
import { LoginDto, RegisterDto } from "../types/auth";
import { useAuthStore } from "../stores/authStore";

export function useAuth() {
  const user = useAuthStore((state) => state.user);
  const loading = useAuthStore((state) => state.loading);
  const initialize = useAuthStore((state) => state.initialize);
  const loginAction = useAuthStore((state) => state.login);
  const registerAction = useAuthStore((state) => state.register);
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    void initialize();
  }, [initialize]);

  const login = async (dto: LoginDto) => {
    await loginAction(dto);
  };

  const register = async (dto: RegisterDto) => {
    await registerAction(dto);
  };

  return { user, loading, login, register, logout };
}
