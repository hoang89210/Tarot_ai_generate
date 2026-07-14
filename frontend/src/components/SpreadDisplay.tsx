import { useNavigate } from "react-router-dom";
import type { CardResult } from "../hooks/useGenerate";
import TarotCard from "./TarotCard";

interface Props {
  cards: CardResult[];
  readingId: string;
  isDemo: boolean;
}

export default function SpreadDisplay({ cards, readingId, isDemo }: Props) {
  const navigate = useNavigate();

  const len = cards.length;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold gold-text">Your Reading</h2>
        {isDemo && (
          <p className="text-sm text-gray-400 mt-1">
            Demo reading &mdash;{" "}
            <button
              onClick={() => navigate("/")}
              className="text-amber-400 hover:underline"
            >
              Sign up
            </button>{" "}
            for full readings
          </p>
        )}
      </div>

      <div
        className={`flex flex-wrap justify-center gap-6 ${
          len === 1
            ? ""
            : len === 3
            ? "md:flex-nowrap"
            : "max-w-3xl mx-auto"
        }`}
      >
        {cards.map((card) => (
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

      {!isDemo && (
        <div className="text-center">
          <button
            onClick={() => navigate(`/readings/${readingId}`)}
            className="text-sm text-amber-400 hover:underline"
          >
            View saved reading &rarr;
          </button>
        </div>
      )}
    </div>
  );
}
