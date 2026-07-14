import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { deleteReading, getReading } from "../api/generate";
import TarotCard from "../components/TarotCard";
import type { CardResult } from "../hooks/useGenerate";

interface ReadingDetail {
  id: string;
  spread_type: string | null;
  art_style: string;
  deck_type: string;
  is_demo: boolean;
  created_at: string;
  cards: CardResult[];
}

export default function Reading() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [reading, setReading] = useState<ReadingDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    getReading(id)
      .then(setReading)
      .catch(() => setError("Reading not found"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!id || !confirm("Delete this reading?")) return;
    try {
      await deleteReading(id);
      navigate("/dashboard");
    } catch {}
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="animate-spin w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (error || !reading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-red-400 mb-4">
          {error || "Reading not found"}
        </h1>
        <button
          onClick={() => navigate("/dashboard")}
          className="text-amber-400 hover:underline"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-8">
      <div className="text-center">
        <h1 className="text-2xl font-bold gold-text">Your Reading</h1>
        <p className="text-sm text-gray-400 mt-1">
          {new Date(reading.created_at).toLocaleDateString()} &middot;{" "}
          {reading.art_style} &middot;{" "}
          {reading.spread_type || `${reading.cards.length} cards`}
        </p>
      </div>

      <div
        className={`flex flex-wrap justify-center gap-6 ${
          reading.cards.length === 3 ? "md:flex-nowrap" : ""
        }`}
      >
        {reading.cards.map((card) => (
          <TarotCard
            key={card.position}
            imageUrl={card.image_url}
            name={card.name}
            isReversed={card.is_reversed}
            position={card.position}
            upright={card.upright}
            reversed={card.reversed}
          />
        ))}
      </div>

      <div className="flex justify-center gap-4 pt-4">
        <button
          onClick={() => navigate("/dashboard")}
          className="px-5 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-xl text-sm transition border border-gray-600"
        >
          &larr; Dashboard
        </button>
        <button
          onClick={handleDelete}
          className="px-5 py-2 bg-red-900/50 hover:bg-red-800/50 text-red-300 rounded-xl text-sm transition border border-red-800"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
