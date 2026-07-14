interface Props {
  value: string | undefined;
  onChange: (spread: string | undefined) => void;
}

export default function SpreadSelector({ value, onChange }: Props) {
  const options = [
    { id: undefined, label: "Random (3 Cards)", desc: "Let fate decide" },
    { id: "single", label: "Single Card", desc: "One card insight" },
    {
      id: "three_card",
      label: "3-Card Spread",
      desc: "Past / Present / Future",
    },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-center">
        4. Spread Type{" "}
        <span className="text-sm text-gray-500 font-normal">(optional)</span>
      </h2>

      <div className="flex gap-3 justify-center flex-wrap">
        {options.map((opt) => (
          <button
            key={opt.id || "random"}
            onClick={() => onChange(opt.id)}
            className={`px-4 py-3 rounded-xl border-2 text-left transition ${
              value === opt.id
                ? "border-amber-400 bg-amber-400/10 text-amber-300"
                : "border-gray-700 text-gray-400 hover:border-gray-500"
            }`}
          >
            <div className="font-medium text-sm">{opt.label}</div>
            <div className="text-xs text-gray-500">{opt.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
