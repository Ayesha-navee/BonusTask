"use client";

import { useCallback, useState } from "react";
import actionStyles from "@/styles/exposure-actions.module.css";

/**
 * Post-development actions on an exposure — download, copy, variations, motion.
 * @param {{ exposure: object, onVariation: (exposure: object) => void, onMotion: (exposure: object) => void }} props
 */
export default function ExposureActions({ exposure, onVariation, onMotion }) {
  const [copied, setCopied] = useState(false);

  const handleDownload = useCallback(async () => {
    try {
      const response = await fetch(exposure.url);
      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `exposure-${exposure.id.slice(0, 8)}.jpg`;
      link.click();
      URL.revokeObjectURL(link.href);
    } catch {
      window.open(exposure.url, "_blank");
    }
  }, [exposure]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(exposure.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }, [exposure.prompt]);

  if (exposure.type === "video") {
    return (
      <div className={actionStyles.bar}>
        <button type="button" onClick={handleCopy} className={actionStyles.btn}>
          {copied ? "Copied" : "Copy prompt"}
        </button>
      </div>
    );
  }

  return (
    <div className={actionStyles.bar}>
      <button type="button" onClick={handleDownload} className={actionStyles.btn}>
        Download
      </button>
      <button type="button" onClick={handleCopy} className={actionStyles.btn}>
        {copied ? "Copied" : "Copy prompt"}
      </button>
      <button
        type="button"
        onClick={() => onVariation(exposure)}
        className={actionStyles.btn}
      >
        Re-develop
      </button>
      <button
        type="button"
        onClick={() => onMotion(exposure)}
        className={actionStyles.btn}
      >
        Develop motion
      </button>
    </div>
  );
}
