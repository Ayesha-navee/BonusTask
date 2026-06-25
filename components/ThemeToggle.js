"use client";

import { useTheme } from "@/components/ThemeProvider";

/**
 * Literal light-switch toggle for darkroom / lights-on modes.
 */
export default function ThemeToggle() {
  const { theme, toggleTheme, isLightsOn } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLightsOn ? "Turn lights off — return to darkroom" : "Turn lights on — daylight editing room"}
      aria-pressed={isLightsOn}
      className="group flex min-h-11 min-w-11 items-center gap-2 rounded-md px-2 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-accent focus-visible:ring-offset-2 focus-visible:ring-offset-darkroom-bg dark:focus-visible:ring-offset-darkroom-bg"
    >
      <span className="font-sans text-xs text-muted-warm group-hover:text-cream-text transition-colors hidden sm:inline">
        {isLightsOn ? "Lights on" : "Safelight"}
      </span>
      <span
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border border-warm transition-colors ${isLightsOn
            ? "bg-amber-accent/30 border-amber-accent/40"
            : "bg-darkroom-surface border-warm"
          }`}
        aria-hidden="true"
      >
        <span
          className={`inline-block h-4 w-4 rounded-full shadow-sm transition-transform duration-200 ${isLightsOn
              ? "translate-x-5 bg-amber-accent"
              : "translate-x-1 bg-safelight"
            }`}
        />
      </span>
      <span className="sr-only">
        Current mode: {theme === "dark" ? "darkroom" : "daylight editing room"}
      </span>
    </button>
  );
}
