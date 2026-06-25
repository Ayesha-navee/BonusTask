/**
 * Photo / Motion segmented mode toggle.
 * @param {{ value: 'image' | 'video', onChange: (v: 'image' | 'video') => void, disabled?: boolean }} props
 */
export default function ModeToggle({ value, onChange, disabled = false }) {
  return (
    <div
      className="inline-flex rounded-md border border-warm bg-darkroom-surface p-0.5 shadow-tray"
      role="group"
      aria-label="Capture mode"
    >
      {[
        { id: "image", label: "Photo" },
        { id: "video", label: "Motion" },
      ].map((mode) => (
        <button
          key={mode.id}
          type="button"
          disabled={disabled}
          onClick={() => onChange(mode.id)}
          aria-pressed={value === mode.id}
          className={`min-h-11 min-w-[4.5rem] px-4 py-2 font-sans text-sm rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-accent ${value === mode.id
              ? "bg-safelight text-cream-text shadow-sm"
              : "text-muted-warm hover:text-cream-text"
            }`}
        >
          {mode.label}
        </button>
      ))}
    </div>
  );
}
