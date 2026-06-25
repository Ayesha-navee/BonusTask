/**
 * Visual aspect ratio selector — Magnific-style preset buttons.
 * @param {{ value: string, onChange: (v: string) => void, disabled?: boolean }} props
 */
const RATIOS = [
  { value: "1:1", label: "Square", icon: "□" },
  { value: "16:9", label: "Landscape", icon: "▭" },
  { value: "9:16", label: "Portrait", icon: "▯" },
  { value: "4:3", label: "4:3", icon: "▬" },
  { value: "3:4", label: "3:4", icon: "▮" },
];

export default function AspectRatioPicker({ value, onChange, disabled = false }) {
  return (
    <div className="min-w-0">
      <span className="font-sans text-xs text-muted-warm uppercase tracking-wider block mb-2">
        Frame
      </span>
      <div
        className="flex flex-wrap gap-1.5"
        role="radiogroup"
        aria-label="Aspect ratio"
      >
        {RATIOS.map((ratio) => (
          <button
            key={ratio.value}
            type="button"
            role="radio"
            aria-checked={value === ratio.value}
            aria-label={`${ratio.label} ${ratio.value}`}
            disabled={disabled}
            onClick={() => onChange(ratio.value)}
            className={`min-h-11 min-w-11 flex flex-col items-center justify-center gap-0.5 rounded-md border px-2 py-1.5 font-sans text-[0.65rem] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-accent disabled:opacity-50 ${
              value === ratio.value
                ? "border-safelight bg-safelight/15 text-cream-text"
                : "border-warm text-muted-warm hover:text-cream-text hover:border-amber-accent/40"
            }`}
          >
            <span className="text-base leading-none" aria-hidden="true">
              {ratio.icon}
            </span>
            <span>{ratio.value}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
