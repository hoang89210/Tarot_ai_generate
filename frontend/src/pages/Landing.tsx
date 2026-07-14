import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthModal from "../components/AuthModal";
import { useAuth } from "../hooks/useAuth";

export default function Landing() {
  const { isAuthenticated } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center space-y-8 max-w-3xl mx-auto">
        <div className="text-6xl mb-4">✦</div>
        <h1 className="text-5xl md:text-7xl font-bold gold-text leading-tight">
          Your Face on a Tarot Card
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Upload your photo, choose an art style, and get unique tarot cards
          generated with your likeness. Pick from Classic, Cyberpunk,
          Watercolor, or Anime.
        </p>

        <div className="flex gap-4 justify-center pt-4">
          <button
            onClick={() => navigate("/generate")}
            className="px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white rounded-2xl text-lg font-bold transition shadow-lg shadow-amber-600/25"
          >
            Try Free Demo ✦
          </button>

          {!isAuthenticated && (
            <button
              onClick={() => setShowAuth(true)}
              className="px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white rounded-2xl text-lg font-bold transition border border-gray-600"
            >
              Sign Up
            </button>
          )}
        </div>
      </div>

      <div className="mt-24 grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          {
            emoji: "🃏",
            title: "Classic Tarot",
            desc: "Medieval woodcut style with ornate gold borders",
          },
          {
            emoji: "⚡",
            title: "Cyberpunk",
            desc: "Neon-drenched futuristic aesthetic",
          },
          {
            emoji: "🎨",
            title: "Watercolor",
            desc: "Soft ethereal washes and boho flair",
          },
          {
            emoji: "🌸",
            title: "Anime",
            desc: "Vibrant cel-shaded manga illustration",
          },
        ].map((s) => (
          <div
            key={s.title}
            className="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-center card-shadow"
          >
            <div className="text-4xl mb-3">{s.emoji}</div>
            <h3 className="text-lg font-semibold gold-text">{s.title}</h3>
            <p className="text-sm text-gray-400 mt-2">{s.desc}</p>
          </div>
        ))}
      </div>

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </div>
  );
}
