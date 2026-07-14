import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import AuthModal from "./AuthModal";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <nav className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">✦</span>
            <span className="text-xl font-semibold gold-text">Tarot Forge</span>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              to="/generate"
              className="text-sm text-gray-300 hover:text-white transition"
            >
              Generate
            </Link>

            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="text-sm text-gray-300 hover:text-white transition"
                >
                  My Readings
                </Link>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-400">
                    {user?.display_name}
                  </span>
                  <button
                    onClick={() => {
                      logout();
                      navigate("/");
                    }}
                    className="text-sm text-gray-500 hover:text-red-400 transition"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <button
                onClick={() => setShowAuth(true)}
                className="bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </nav>

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </>
  );
}
