import { useAuth } from "../hooks/useAuth";

interface Props {
  onClick: () => void;
  loading: boolean;
  disabled: boolean;
}

export default function GenerateButton({ onClick, loading, disabled }: Props) {
  const { isAuthenticated } = useAuth();

  return (
    <div className="text-center">
      <button
        onClick={onClick}
        disabled={disabled || loading}
        className={`
          px-10 py-4 rounded-2xl text-lg font-bold transition
          ${
            disabled && !loading
              ? "bg-gray-700 text-gray-500 cursor-not-allowed"
              : "bg-amber-600 hover:bg-amber-500 text-white shadow-lg shadow-amber-600/25"
          }
          ${loading ? "bg-amber-700" : ""}
        `}
      >
        {loading ? (
          <span className="flex items-center gap-3">
            <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
            Forging Your Cards...
          </span>
        ) : isAuthenticated ? (
          "Generate Reading 🔮"
        ) : (
          "Try Free Demo 🔮"
        )}
      </button>
    </div>
  );
}
