/**
 * Imagination level control — how faithfully the process follows the prompt.
 * @param {{ value: string, onChange: (v: string) => void, disabled?: boolean }} props
 */
const LEVELS = [
  { value: "subtle", label: "Faithful", hint: "Sticks close to your negative" },
  { value: "balanced", label: "Balanced", hint: "Some creative latitude" },
  { value: "wild", label: "Wild", hint: "Bold interpretation in the bath" },
];

export default function InterpretationControl({ value, onChange, disabled = false }) {
  return (
    <div className="min-w-0">
      <span className="font-sans text-xs text-muted-warm uppercase tracking-wider block mb-2">
      </span>
      <div
        className="inline-flex w-full rounded-md border border-warm bg-darkroom-surface p-0.5 shadow-tray"
        role="radiogroup"
        aria-label="Interpretation level"
      >
        {LEVELS.map((level) => (
          <button
            key={level.value}
            type="button"
            role="radio"
            aria-checked={value === level.value}
            title={level.hint}
            disabled={disabled}
            onClick={() => onChange(level.value)}
            className={`flex-1 min-h-11 px-2 py-2 font-sans text-xs rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-accent ${value === level.value
                ? "bg-safelight text-cream-text"
                : "text-muted-warm hover:text-cream-text"
              }`}
          >
            {level.label}
          </button>
        ))}
      </div>
    </div>
  );
}
