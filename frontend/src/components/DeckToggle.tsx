import { useAuth } from "../hooks/useAuth";

interface Props {
  value: string;
  onChange: (deck: string) => void;
}

export default function DeckToggle({ value, onChange }: Props) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-center">
          3. Deck Selection
        </h2>
        <div className="bg-gray-800/50 rounded-xl p-6 text-center border border-gray-700">
          <p className="text-gray-400">
            Sign in to choose between Major Arcana (22 cards)
            and Full Deck (78 cards)
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-center">3. Deck Selection</h2>

      <div className="flex gap-3 justify-center">
        <button
          onClick={() => onChange("major")}
          className={`px-6 py-3 rounded-xl border-2 font-medium transition ${
            value === "major"
              ? "border-amber-400 bg-amber-400/10 text-amber-300"
              : "border-gray-600 text-gray-400 hover:border-gray-500"
          }`}
        >
          Major Arcana (22)
        </button>
        <button
          onClick={() => onChange("full")}
          className={`px-6 py-3 rounded-xl border-2 font-medium transition ${
            value === "full"
              ? "border-amber-400 bg-amber-400/10 text-amber-300"
              : "border-gray-600 text-gray-400 hover:border-gray-500"
          }`}
        >
          Full Deck (78)
        </button>
      </div>
    </div>
  );
}
