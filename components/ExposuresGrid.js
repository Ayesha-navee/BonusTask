import ExposureCard from "@/components/ExposureCard";
import EmptyTray from "@/components/EmptyTray";

/**
 * Main exposures results grid with staggered developing reveals.
 * @param {{
 *   exposures: Array,
 *   isLoading: boolean,
 *   hasGenerated: boolean,
 *   placeholderCount?: number,
 *   onVariation?: (exposure: object) => void,
 *   onMotion?: (exposure: object) => void,
 * }} props
 */
export default function ExposuresGrid({
  exposures,
  isLoading,
  hasGenerated,
  placeholderCount = 4,
  onVariation,
  onMotion,
}) {
  if (!hasGenerated && !isLoading) {
    return <EmptyTray />;
  }

  const items =
    isLoading && exposures.length === 0
      ? Array.from({ length: placeholderCount }, (_, i) => ({
        id: `placeholder-${i}`,
        type: "image",
        url: "",
        prompt: "",
        aspectRatio: "1:1",
      }))
      : exposures;

  return (
    <section aria-label="Exposures">
      <h2 className="font-serif text-lg text-cream-text mb-4">Exposures</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
        {items.map((exposure, index) => (
          <ExposureCard
            key={exposure.id}
            exposure={exposure}
            index={index}
            isLoading={isLoading}
            isReady={!isLoading && hasGenerated}
            onVariation={onVariation}
            onMotion={onMotion}
          />
        ))}
      </div>
    </section>
  );
}
