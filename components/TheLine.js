import ClothespinThumbnail from "@/components/ClothespinThumbnail";
import lineStyles from "@/styles/clothesline.module.css";

/**
 * Horizontally scrollable clothesline history strip.
 *
 * Two render modes:
 *  - default (compact=false): full-width standalone section, with the
 *    "The Line" heading and the decorative SVG clothesline curve behind
 *    the thumbnails. Used below the header on mobile/tablet (<lg).
 *  - compact=true: stripped down for embedding inside Header's right-hand
 *    slot at lg+. No heading (would be redundant next to the theme
 *    toggle), no SVG curve (the curve's fixed viewBox stretches badly at
 *    header height/width), smaller thumbnails, tighter gaps. Still keeps
 *    an aria-label on the wrapping element so the section remains
 *    identifiable to screen readers even without a visible heading.
 *
 * @param {{ items: Array, compact?: boolean }} props
 */
export default function TheLine({ items = [], compact = false }) {
  if (items.length === 0) return null;

  if (compact) {
    return (
      <div
        aria-label="The Line — past exposures"
        className={`${lineStyles.scrollTrack} ${lineStyles.scrollTrackCompact} min-w-0`}
      >
        {items.map((item) => (
          <ClothespinThumbnail key={item.id} item={item} compact />
        ))}
      </div>
    );
  }

  return (
    <section aria-label="The Line — past exposures" className="w-full min-w-0">
      <h2 className="font-serif text-sm text-muted-warm px-4 sm:px-6 pt-3">
        The Line
      </h2>
      <div className={lineStyles.lineContainer}>
        <svg
          className={lineStyles.clothesline}
          viewBox="0 0 1200 40"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className={lineStyles.clotheslinePath}
            d="M 0 28 Q 300 8, 600 22 T 1200 18"
          />
        </svg>
        <div className={lineStyles.scrollTrack}>
          {items.map((item) => (
            <ClothespinThumbnail key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}