interface Props {
  imageUrl: string;
  name: string;
  isReversed: boolean;
  position: string;
  upright: string;
  reversed: string;
}

export default function TarotCard({
  imageUrl,
  name,
  isReversed,
  position,
  upright,
  reversed: reversedText,
}: Props) {
  return (
    <div className="group">
      <div
        className="relative w-[200px] h-[300px] sm:w-[220px] sm:h-[330px] mx-auto rounded-xl overflow-hidden card-shadow
          transition-transform duration-300 group-hover:scale-[1.03] group-hover:-translate-y-1"
      >
        <img
          src={imageUrl}
          alt={name}
          className={`w-full h-full object-cover ${isReversed ? "rotate-180" : ""}`}
        />

        {isReversed && (
          <div className="absolute top-2 left-2 bg-red-600/80 text-white text-xs px-2 py-0.5 rounded-full">
            Reversed
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
          <div className="text-xs text-gray-400 uppercase tracking-wider">
            {position}
          </div>
          <div className="text-white font-semibold text-sm">{name}</div>
        </div>
      </div>

      <div className="mt-3 text-center max-w-[220px] mx-auto">
        <p className="text-sm text-gray-300 leading-relaxed">
          {isReversed ? reversedText : upright}
        </p>
      </div>
    </div>
  );
}
