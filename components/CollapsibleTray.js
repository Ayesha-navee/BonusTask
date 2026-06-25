"use client";

import { useId, useState } from "react";

/**
 * Accordion tray for advanced settings and style presets.
 *
 * Note on the horizontal control bar restructure: this component needed
 * NO internal layout rewrite. It's a generic accordion shell — a
 * horizontal header button (already `flex justify-between`) plus
 * `{children}`, with zero knowledge of what's rendered inside it. The
 * actual control groups (Frame picker, Exposures/Process dials,
 * Interpretation toggle) are siblings of this component in page.js, not
 * children of it — only "Advanced — style presets" and "Exposure
 * guides — inspiration" are wrapped in <CollapsibleTray>.
 *
 * The one real change: `min-w-0` and a `max-width` cap were added to the
 * root. In the lg+ horizontal bar, two of these sit side-by-side inside
 * a `flex flex-wrap` row with no width constraint from the parent. Without
 * a cap, opening one accordion (revealing its wrapped-button panel
 * content) could push that flex item wider than its closed sibling, with
 * no ceiling — `max-w-xs` keeps both instances visually consistent
 * whether open or closed, and `min-w-0` lets them shrink properly if the
 * bar wraps to a second row on narrower lg/xl widths. This does not
 * affect the original full-width sidebar or mobile-sheet placements,
 * since `max-w-xs` only constrains down from 100%, never forces growth.
 *
 * @param {{ title: string, children: React.ReactNode, defaultOpen?: boolean }} props
 */
export default function CollapsibleTray({
  title,
  children,
  defaultOpen = false,
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div className="min-w-0 max-w-full sm:max-w-xs border border-warm rounded-md bg-darkroom-surface/50 shadow-tray overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full min-h-11 items-center justify-between px-4 py-2.5 font-sans text-sm text-cream-text hover:bg-darkroom-surface/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-accent"
      >
        <span>{title}</span>
        <span
          className={`text-amber-accent transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        >
          ▾
        </span>
      </button>
      {open && (
        <div id={panelId} className="px-4 pb-4 pt-1 border-t border-warm">
          {children}
        </div>
      )}
    </div>
  );
}