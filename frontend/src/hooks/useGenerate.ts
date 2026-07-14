import { useState } from "react";
import { generateReading, uploadImage } from "../api/generate";

export type Step = "upload" | "style" | "deck" | "spread" | "generate" | "result";

export interface CardResult {
  name: string;
  image_url: string;
  position: string;
  is_reversed: boolean;
  upright: string;
  reversed: string;
}

export interface GenerateResult {
  reading_id: string;
  cards: CardResult[];
  is_demo: boolean;
}

export function useGenerate() {
  const [step, setStep] = useState<Step>("upload");
  const [imageUrl, setImageUrl] = useState<string>("");
  const [style, setStyle] = useState<string>("");
  const [deckType, setDeckType] = useState<string>("major");
  const [spreadType, setSpreadType] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [result, setResult] = useState<GenerateResult | null>(null);

  const handleUpload = async (file: File) => {
    setLoading(true);
    setError("");
    try {
      const url = await uploadImage(file);
      setImageUrl(url);
      setStep("style");
    } catch {
      setError("Upload failed. Try a different image.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    if (!imageUrl || !style) return;
    setLoading(true);
    setError("");
    try {
      const res = await generateReading({
        image_url: imageUrl,
        art_style: style,
        deck_type: deckType,
        spread_type: spreadType,
      });
      setResult(res);
      setStep("result");
    } catch {
      setError("Generation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setStep("upload");
    setImageUrl("");
    setStyle("");
    setDeckType("major");
    setSpreadType(undefined);
    setLoading(false);
    setError("");
    setResult(null);
  };

  return {
    step,
    setStep,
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
  };
}
