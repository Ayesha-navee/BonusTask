import Tag from "@/components/Tag";
import noteStyles from "@/styles/note.module.css";

const INTERPRETATION_LABELS = {
  subtle: "Faithful",
  balanced: "Balanced",
  wild: "Wild",
};

/**
 * Index-card style prompt detail, now rendered as a full-width banner
 * directly above ExposuresGrid (relocated from a narrow side-column).
 *
 * Width note: this component intentionally has NO max-width of its own
 * anymore. It previously carried `lg:max-w-md` (28rem/448px), which was
 * correct when it sat in a fixed-width side column next to the grid. Now
 * that it's rendered inside page.js's `max-w-4xl mx-auto` results
 * wrapper, that old cap would fight the parent and force the card to a
 * fraction of the available width — visually tiny and off-center above
 * a much wider Exposures grid below it. Width capping is the parent's
 * job now (max-w-4xl in page.js); this component fills whatever width
 * it's given via `w-full`.
 *
 * @param {{ prompt: string, negativePrompt?: string, model: string, type: string, interpretation?: string }} props
 */
export default function NoteCard({
  prompt,
  negativePrompt = "",
  model,
  type,
  interpretation,
}) {
  if (!prompt) return null;

  return (
    <aside
      className={`${noteStyles.noteCard} w-full mb-4`}
      aria-label="Exposure details"
    >
      <span className={noteStyles.clip} aria-hidden="true" />
      <p className="font-serif text-xs text-muted-warm uppercase tracking-wider mb-1.5">
        The Note
      </p>
      <p className={`${noteStyles.noteText} font-sans text-sm text-cream-text leading-relaxed`}>
        {prompt}
      </p>
      {negativePrompt && (
        <p className={`${noteStyles.noteText} font-sans text-xs text-muted-warm mt-2 leading-relaxed`}>
          <span className="text-safelight/80">Masked out:</span> {negativePrompt}
        </p>
      )}
      <div className="flex flex-wrap gap-2 mt-3">
        <Tag>{model === "auto" ? "Auto process" : model}</Tag>
        <Tag>{type === "video" ? "Motion" : "Photo"}</Tag>
        {interpretation && (
          <Tag>{INTERPRETATION_LABELS[interpretation] || interpretation}</Tag>
        )}
      </div>
    </aside>
  );
}