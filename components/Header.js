import ThemeToggle from "@/components/ThemeToggle";
import TheLine from "@/components/TheLine";

/**
 * App header — wordmark, centered tagline, safelight indicator, theme
 * toggle, and (lg+) The Line history strip embedded on the right.
 *
 * Layout behavior:
 *  - lg and up: single row, 3 zones — [wordmark] [tagline, centered]
 *    [safelight + theme + compact Line]. The Line renders here via
 *    <TheLine compact /> and must NOT also render on the page body at
 *    this breakpoint (the page component is responsible for that split).
 *  - below lg: header collapses to 2 zones — [wordmark + tagline stacked]
 *    [safelight + theme]. The Line is hidden from the header entirely;
 *    the page body renders a full-width <TheLine /> strip directly below
 *    the header instead (page component's responsibility, not Header's).
 *
 * Header itself never renders two copies of The Line — it only renders
 * the compact version, only at lg+. `lineItems` is owned by the page
 * component (DarkroomPage) and passed down here; Header does not fetch
 * or own history state itself.
 *
 * @param {{ isDeveloping?: boolean, lineItems?: Array<object> }} props
 */
export default function Header({ isDeveloping = false, lineItems = [] }) {
  return (
    <header className="border-b border-warm bg-darkroom-bg/80 backdrop-blur-sm sticky top-0 z-30">
      <div className="flex items-center gap-4 px-4 py-3 sm:px-6 max-w-screen-2xl mx-auto">
        {/* ── Left: wordmark ──────────────────────────────────────── */}
        <div className="min-w-0 flex-1 lg:flex-none lg:w-48">
          <h1 className="font-serif text-xl sm:text-2xl text-cream-text tracking-tight truncate">
            The Darkroom
          </h1>
          {/* Tagline stays under wordmark below lg; moves to its own
              centered zone at lg+ (hidden here, shown in center zone) */}
          <p className="font-sans text-xs text-muted-warm hidden sm:block lg:hidden">
            PROMPTS BECOME PHOTOGRAPHS
          </p>
        </div>

        {/* ── Center: tagline (lg+ only) ──────────────────────────── */}
        <p className="hidden lg:block flex-1 text-center font-sans text-xs text-muted-warm truncate px-4">
          Where prompts become photographs
        </p>

        {/* ── Right: safelight + theme toggle + compact Line (lg+) ─── */}
        <div className="flex items-center gap-3 shrink-0 lg:w-auto lg:flex-none lg:justify-end lg:min-w-0">
          {isDeveloping && (
            <div
              className="flex items-center gap-1.5 shrink-0"
              role="status"
              aria-live="polite"
              aria-label="Safelight active — developing in progress"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-safelight opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-safelight" />
              </span>
              <span className="font-sans text-xs text-safelight hidden md:inline">
                Developing…
              </span>
            </div>
          )}
          <ThemeToggle />

          {/* The Line — compact mode, lg+ only. Hidden below lg; the page
              body renders the full-size strip there instead. min-w-0 lets
              it shrink/scroll inside the header without forcing the
              header wider than the viewport. */}
          <div className="hidden lg:block min-w-0 max-w-[280px] xl:max-w-[360px]">
            <TheLine items={lineItems} compact />
          </div>
        </div>
      </div>
    </header>
  );
}