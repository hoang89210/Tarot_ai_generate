import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

interface Props {
  onClose: () => void;
}

type Tab = "login" | "register";

export default function AuthModal({ onClose }: Props) {
  const { login, register, loginWithTestAccount } = useAuth();
  const [tab, setTab] = useState<Tab>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (tab === "login") {
        await login(email, password);
      } else {
        await register(email, password, name);
      }
      onClose();
    } catch (err: any) {
      setError(
        err?.response?.data?.detail || "Something went wrong. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleTestAccount = async () => {
    setError("");
    setLoading(true);
    try {
      await loginWithTestAccount();
      onClose();
    } catch {
      setError("Test account login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-md p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"
        >
          ✕
        </button>

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setTab("login")}
            className={`pb-2 text-lg font-medium border-b-2 transition ${
              tab === "login"
                ? "text-amber-400 border-amber-400"
                : "text-gray-500 border-transparent"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setTab("register")}
            className={`pb-2 text-lg font-medium border-b-2 transition ${
              tab === "register"
                ? "text-amber-400 border-amber-400"
                : "text-gray-500 border-transparent"
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === "register" && (
            <input
              type="text"
              placeholder="Display Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-500"
              required
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-500"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-500"
            required
          />

          {error && (
            <p className="text-red-400 text-sm">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-amber-600 hover:bg-amber-500 disabled:bg-amber-800 rounded-lg font-medium transition"
          >
            {loading
              ? "Loading..."
              : tab === "login"
              ? "Sign In"
              : "Create Account"}
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-gray-700">
          <button
            onClick={handleTestAccount}
            disabled={loading}
            className="w-full py-3 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm text-gray-300 transition"
          >
            🔑 Use Test Account
          </button>
        </div>
      </div>
    </div>
  );
}
