"use client";

import { useCallback, useRef } from "react";
import buttonStyles from "@/styles/develop-button.module.css";

/**
 * Primary Develop CTA with chemical-bath ripple on click.
 * @param {{ onClick: () => void, disabled?: boolean, isLoading?: boolean }} props
 */
export default function DevelopButton({
  onClick,
  disabled = false,
  isLoading = false,
}) {
  const buttonRef = useRef(null);

  const handleClick = useCallback(
    (e) => {
      if (disabled || isLoading) return;

      const button = buttonRef.current;
      if (button) {
        const rect = button.getBoundingClientRect();
        const ripple = document.createElement("span");
        const size = Math.max(rect.width, rect.height);
        ripple.className = buttonStyles.ripple;
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
        button.appendChild(ripple);
        ripple.addEventListener("animationend", () => ripple.remove());
      }

      onClick();
    },
    [disabled, isLoading, onClick]
  );

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleClick}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={`${buttonStyles.button} ${buttonStyles.glow} w-full sm:w-auto px-8 py-3 rounded-md bg-safelight text-cream-text font-sans font-medium text-sm tracking-wide disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-accent focus-visible:ring-offset-2 focus-visible:ring-offset-darkroom-bg`}
    >
      {isLoading ? "In the bath…" : "Develop"}
    </button>
  );
}
