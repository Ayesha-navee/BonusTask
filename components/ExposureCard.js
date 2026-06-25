"use client";

import { memo, useCallback } from "react";
import Image from "next/image";
import DevelopingOverlay from "@/components/DevelopingOverlay";
import ExposureActions from "@/components/ExposureActions";
import { captionFromPrompt } from "@/lib/utils";
import cardStyles from "@/styles/exposure-card.module.css";

const ASPECT_MAP = {
  "1:1": "1",
  "4:3": "4 / 3",
  "3:4": "3 / 4",
  "16:9": "16 / 9",
  "9:16": "9 / 16",
};

/**
 * Single developed photograph card with reveal animation, caption, and actions.
 */
function ExposureCard({
  exposure,
  index,
  isLoading,
  isReady,
  onVariation,
  onMotion,
}) {
  const aspectRatio = ASPECT_MAP[exposure.aspectRatio] || "1";
  const caption = captionFromPrompt(exposure.prompt);
  const revealDelay = index * 100;
  const isPlaceholder = !exposure.url;

  const handleVariation = useCallback(
    (exp) => onVariation?.(exp),
    [onVariation]
  );

  const handleMotion = useCallback(
    (exp) => onMotion?.(exp),
    [onMotion]
  );

  const mediaContent = isPlaceholder ? (
    <div className="absolute inset-0 bg-[#0a0806]" aria-hidden="true" />
  ) : exposure.type === "video" ? (
    <video
      src={exposure.url}
      poster={exposure.thumbnailUrl}
      controls
      className="absolute inset-0 h-full w-full object-cover"
      aria-label={`Developed motion exposure: ${exposure.prompt}`}
    />
  ) : (
    <Image
      src={exposure.url}
      alt={`Developed exposure: ${exposure.prompt}`}
      fill
      sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw"
      className="object-cover"
    />
  );

  return (
    <article className="min-w-0 group">
      <div className={cardStyles.photoFrame}>
        <div
          className={cardStyles.imageWrap}
          style={{ "--aspect-ratio": aspectRatio }}
        >
          <DevelopingOverlay
            key={`${exposure.id}-${isLoading}-${isReady}`}
            isLoading={isLoading}
            isReady={isReady && !isPlaceholder}
            revealDelay={revealDelay}
          >
            {mediaContent}
          </DevelopingOverlay>
        </div>
        {!isPlaceholder && caption && (
          <p className={cardStyles.caption}>{caption}…</p>
        )}
        {!isPlaceholder && isReady && onVariation && onMotion && (
          <ExposureActions
            exposure={exposure}
            onVariation={handleVariation}
            onMotion={handleMotion}
          />
        )}
      </div>
    </article>
  );
}

export default memo(ExposureCard);
