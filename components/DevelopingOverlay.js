"use client";

import { useEffect, useState } from "react";
import revealStyles from "@/styles/developing-reveal.module.css";

/**
 * Black undeveloped film layer with chemical-bath reveal animation.
 * @param {{ isLoading: boolean, isReady: boolean, revealDelay?: number, children: React.ReactNode }} props
 */
export default function DevelopingOverlay({
  isLoading,
  isReady,
  revealDelay = 0,
  children,
}) {
  const [revealStarted, setRevealStarted] = useState(false);
  const [revealComplete, setRevealComplete] = useState(false);

  useEffect(() => {
    if (isLoading || !isReady) return undefined;

    const startTimer = setTimeout(() => setRevealStarted(true), revealDelay);
    const endTimer = setTimeout(
      () => setRevealComplete(true),
      revealDelay + 1350
    );

    return () => {
      clearTimeout(startTimer);
      clearTimeout(endTimer);
    };
  }, [isLoading, isReady, revealDelay]);

  const phase = isLoading
    ? "loading"
    : revealComplete
      ? "revealed"
      : revealStarted
        ? "revealing"
        : "loading";

  return (
    <div className={revealStyles.overlay}>
      {phase === "revealed" && (
        <div className="absolute inset-0 z-1">{children}</div>
      )}

      {phase === "revealing" && (
        <>
          <div
            className={`${revealStyles.revealLayer} ${revealStyles.revealActive}`}
          >
            {children}
          </div>
          <div
            className={`${revealStyles.amberWash} ${revealStyles.washActive}`}
            aria-hidden="true"
          />
        </>
      )}

      {(phase === "loading" || phase === "revealing") && (
        <div className={revealStyles.undeveloped} aria-hidden="true">
          {phase === "loading" && (
            <div className={revealStyles.undevelopedPulse} />
          )}
        </div>
      )}
    </div>
  );
}
