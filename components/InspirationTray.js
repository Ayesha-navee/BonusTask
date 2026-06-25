/**
 * Exposure guide templates — Magnific-style quick-start prompts.
 * @param {{ onSelect: (prompt: string) => void, disabled?: boolean }} props
 */
const GUIDES = [
  {
    id: "misty-pier",
    label: "Misty pier",
    prompt: "misty pier at dawn, amber fog rolling in, soft natural light, shallow depth of field",
  },
  {
    id: "portrait-tungsten",
    label: "Tungsten portrait",
    prompt: "intimate portrait under warm tungsten light, film grain, 85mm lens, creamy bokeh",
  },
  {
    id: "product-still",
    label: "Product still",
    prompt: "minimal product still life on dark wood surface, single safelight glow, studio setup",
  },
  {
    id: "forest-golden",
    label: "Golden forest",
    prompt: "forest path at golden hour, dappled light through trees, cinematic wide angle",
  },
  {
    id: "urban-night",
    label: "Urban night",
    prompt: "rain-slick city street at night, neon reflections, long exposure light trails",
  },
  {
    id: "editorial-fashion",
    label: "Editorial",
    prompt: "high-fashion editorial shot, dramatic side lighting, muted earth tones, magazine quality",
  },
];

export default function InspirationTray({ onSelect, disabled = false }) {
  return (
    <div className="pt-2">
      <p className="font-sans text-xs text-muted-warm mb-3 leading-relaxed">
      </p>
      <div className="flex flex-wrap gap-2">
        {GUIDES.map((guide) => (
          <button
            key={guide.id}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(guide.prompt)}
            className="min-h-11 px-3 py-1.5 rounded-full border border-warm font-sans text-xs text-muted-warm hover:text-cream-text hover:border-amber-accent/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-accent disabled:opacity-50"
          >
            {guide.label}
          </button>
        ))}
      </div>
    </div>
  );
}
