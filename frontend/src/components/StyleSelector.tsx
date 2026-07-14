interface Props {
  value: string;
  onChange: (style: string) => void;
}

const STYLES = [
  {
    id: "classic",
    name: "Classic Tarot",
    desc: "Medieval woodcut, gold borders, vintage",
    emoji: "🃏",
    bg: "from-amber-800 to-amber-950",
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk Neon",
    desc: "Neon pink/cyan, holographic, futuristic",
    emoji: "⚡",
    bg: "from-fuchsia-800 to-blue-900",
  },
  {
    id: "watercolor",
    name: "Watercolor Boho",
    desc: "Soft washes, pastels, ethereal",
    emoji: "🎨",
    bg: "from-emerald-700 to-teal-900",
  },
  {
    id: "anime",
    name: "Anime / Manga",
    desc: "Cel shaded, vibrant, manga style",
    emoji: "🌸",
    bg: "from-rose-700 to-purple-900",
  },
];

export default function StyleSelector({ value, onChange }: Props) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-center">
        2. Choose Art Style
      </h2>

      <div className="grid grid-cols-2 gap-4">
        {STYLES.map((s) => (
          <button
            key={s.id}
            onClick={() => onChange(s.id)}
            className={`relative p-4 rounded-xl border-2 bg-gradient-to-br ${s.bg} text-left transition
              ${
                value === s.id
                  ? "border-amber-400 glow-border"
                  : "border-gray-700 hover:border-gray-500"
              }
            `}
          >
            <div className="text-3xl mb-2">{s.emoji}</div>
            <div className="font-medium text-white">{s.name}</div>
            <div className="text-xs text-gray-300 mt-1">{s.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
