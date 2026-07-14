import { create } from "zustand";
import api from "../api/client";

export interface User {
  id: string;
  email: string;
  display_name: string;
  avatar_url: string | null;
  readings_count: number;
  is_premium: boolean;
  created_at: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  setAuth: (token: string, user: User) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  loginWithTestAccount: () => Promise<void>;
  logout: () => void;
  loadFromStorage: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  loading: true,

  setAuth: (token, user) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    set({ token, user });
  },

  login: async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    get().setAuth(data.token, data.user);
  },

  register: async (email, password, name) => {
    const { data } = await api.post("/auth/register", {
      email,
      password,
      display_name: name,
    });
    get().setAuth(data.token, data.user);
  },

  loginWithTestAccount: async () => {
    const { data } = await api.post("/auth/login", {
      email: "test@tarotforge.app",
      password: "test1234",
    });
    get().setAuth(data.token, data.user);
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    set({ user: null, token: null });
  },

  loadFromStorage: () => {
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        set({ user, token, loading: false });
      } catch {
        set({ loading: false });
      }
    } else {
      set({ loading: false });
    }
  },
}));
