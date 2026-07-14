import { useAuthStore } from "../store/authStore";

export function useAuth() {
  const user = useAuthStore((s) => s.user);
  const token = useAuthStore((s) => s.token);
  const loading = useAuthStore((s) => s.loading);
  const login = useAuthStore((s) => s.login);
  const register = useAuthStore((s) => s.register);
  const loginWithTestAccount = useAuthStore((s) => s.loginWithTestAccount);
  const logout = useAuthStore((s) => s.logout);

  return {
    user,
    token,
    loading,
    isAuthenticated: !!token && !!user,
    login,
    register,
    loginWithTestAccount,
    logout,
  };
}
