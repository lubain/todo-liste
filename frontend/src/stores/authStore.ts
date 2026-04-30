import { create } from "zustand";
import { authApi } from "../services/authApi";
import { LoginDto, RegisterDto, User } from "../types/auth";
import { useTodoStore } from "./todoStore";

interface AuthStoreState {
  user: User | null;
  loading: boolean;
  initialized: boolean;
  initialize: () => Promise<void>;
  login: (dto: LoginDto) => Promise<void>;
  register: (dto: RegisterDto) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthStoreState>((set, get) => ({
  user: null,
  loading: true,
  initialized: false,
  initialize: async () => {
    if (get().initialized) {
      return;
    }

    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (!token || !storedUser) {
      set({ loading: false, initialized: true, user: null });
      return;
    }

    try {
      const user = JSON.parse(storedUser) as User;
      set({ user, loading: false, initialized: true });
    } catch {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      set({ user: null, loading: false, initialized: true });
    }
  },
  login: async (dto) => {
    const { accessToken, user } = await authApi.login(dto);
    localStorage.setItem("token", accessToken);
    localStorage.setItem("user", JSON.stringify(user));
    set({ user, loading: false, initialized: true });
  },
  register: async (dto) => {
    const { accessToken, user } = await authApi.register(dto);
    localStorage.setItem("token", accessToken);
    localStorage.setItem("user", JSON.stringify(user));
    set({ user, loading: false, initialized: true });
  },
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    useTodoStore.getState().clear();
    set({ user: null, loading: false, initialized: true });
  },
}));
