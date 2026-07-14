import { useAuth } from "../hooks/useAuth";
import { useGenerate } from "../hooks/useGenerate";
import ImageUpload from "../components/ImageUpload";
import StyleSelector from "../components/StyleSelector";
import DeckToggle from "../components/DeckToggle";
import SpreadSelector from "../components/SpreadSelector";
import GenerateButton from "../components/GenerateButton";
import SpreadDisplay from "../components/SpreadDisplay";

export default function Generator() {
  const { isAuthenticated } = useAuth();
  const {
    step,
    imageUrl,
    style,
    setStyle,
    deckType,
    setDeckType,
    spreadType,
    setSpreadType,
    loading,
    error,
    result,
    handleUpload,
    handleGenerate,
    reset,
  } = useGenerate();

  if (result) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <SpreadDisplay
          cards={result.cards}
          readingId={result.reading_id}
          isDemo={result.is_demo}
        />
        <div className="text-center mt-8">
          <button
            onClick={reset}
            className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-xl transition border border-gray-600"
          >
            New Reading
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 space-y-10">
      <div className="text-center">
        <h1 className="text-3xl font-bold gold-text">
          {isAuthenticated ? "New Reading" : "Try the Demo"}
        </h1>
        {!isAuthenticated && (
          <p className="text-sm text-gray-400 mt-1">
            Generate 4 free demo cards &mdash; sign in to unlock all features
          </p>
        )}
      </div>

      <ImageUpload onUpload={handleUpload} loading={loading} imageUrl={imageUrl} />

      {imageUrl && (
        <>
          <StyleSelector value={style} onChange={setStyle} />

          {style && (
            <DeckToggle value={deckType} onChange={setDeckType} />
          )}

          {style && (
            <SpreadSelector value={spreadType} onChange={setSpreadType} />
          )}

          {error && (
            <p className="text-red-400 text-center text-sm">{error}</p>
          )}

          {style && (
            <GenerateButton
              onClick={handleGenerate}
              loading={loading}
              disabled={loading}
            />
          )}
        </>
      )}
    </div>
  );
}
