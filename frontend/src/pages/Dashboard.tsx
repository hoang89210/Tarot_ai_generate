import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteReading, listReadings } from "../api/generate";
import { useAuth } from "../hooks/useAuth";

interface ReadingItem {
  id: string;
  spread_type: string | null;
  art_style: string;
  deck_type: string;
  is_demo: boolean;
  card_count: number;
  created_at: string;
}

export default function Dashboard() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [readings, setReadings] = useState<ReadingItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    listReadings()
      .then((res) => setReadings(res.readings))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [isAuthenticated, authLoading]);

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="animate-spin w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold gold-text mb-4">My Readings</h1>
        <p className="text-gray-400 mb-6">
          Sign in to see your saved readings
        </p>
        <Link
          to="/generate"
          className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-xl transition"
        >
          Try Demo
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold gold-text">My Readings</h1>
        <Link
          to="/generate"
          className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-sm font-medium transition"
        >
          + New Reading
        </Link>
      </div>

      {readings.length === 0 ? (
        <div className="text-center py-16 bg-gray-900/50 rounded-2xl border border-gray-800">
          <p className="text-gray-400 mb-4">No readings yet</p>
          <Link
            to="/generate"
            className="text-amber-400 hover:underline"
          >
            Create your first reading
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {readings.map((r) => (
            <ReadingCard key={r.id} reading={r} onDelete={() => setReadings((prev) => prev.filter((x) => x.id !== r.id))} />
          ))}
        </div>
      )}
    </div>
  );
}

function ReadingCard({
  reading,
  onDelete,
}: {
  reading: ReadingItem;
  onDelete: () => void;
}) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm("Delete this reading?")) return;
    setDeleting(true);
    try {
      await deleteReading(reading.id);
      onDelete();
    } catch {
      setDeleting(false);
    }
  };

  const styleEmoji: Record<string, string> = {
    classic: "🃏",
    cyberpunk: "⚡",
    watercolor: "🎨",
    anime: "🌸",
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 card-shadow">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">
              {styleEmoji[reading.art_style] || "✦"}
            </span>
            <span className="font-medium capitalize">{reading.art_style}</span>
            {reading.is_demo && (
              <span className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full">
                Demo
              </span>
            )}
          </div>
          <div className="text-sm text-gray-400">
            {reading.card_count} card
            {reading.card_count !== 1 ? "s" : ""}
            {reading.spread_type ? ` · ${reading.spread_type.replace("_", " ")}` : ""}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {new Date(reading.created_at).toLocaleDateString()}
          </div>
        </div>
        <div className="flex gap-2">
          <Link
            to={`/readings/${reading.id}`}
            className="text-sm text-amber-400 hover:underline"
          >
            View
          </Link>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="text-sm text-red-400 hover:underline disabled:opacity-50"
          >
            {deleting ? "..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
