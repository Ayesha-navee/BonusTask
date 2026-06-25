"use client";

import { useState } from "react";
import negativeStyles from "@/styles/negative.module.css";

const SPROCKET_COUNT = 10;

/**
 * Prompt input framed as a film negative / holder, with mask-out field and safelight assist.
 *
 * compact=true is used when rendered inside the lg+ horizontal control
 * bar (alongside The Tray), where vertical space is shared with several
 * other control groups in the same row. At that size the textarea drops
 * from 4 rows to 2 — still fully usable for short-to-medium prompts, and
 * the field remains a real <textarea> so longer text simply scrolls
 * inside it rather than being truncated or lost.
 *
 * compact=false (default) keeps the original 4-row sizing, used in the
 * mobile/tablet bottom-sheet where the field has the full sheet height
 * to itself.
 *
 * @param {{
 *   value: string,
 *   onChange: (v: string) => void,
 *   negativePrompt?: string,
 *   onNegativeChange?: (v: string) => void,
 *   onAssist?: () => void,
 *   assistLoading?: boolean,
 *   disabled?: boolean,
 *   compact?: boolean,
 * }} props
 */
export default function NegativeInput({
  value,
  onChange,
  negativePrompt = "",
  onNegativeChange,
  onAssist,
  assistLoading = false,
  disabled = false,
  compact = false,
}) {
  const [showMask, setShowMask] = useState(Boolean(negativePrompt));

  return (
    <div className="min-w-0">
      <div className={negativeStyles.negativeCard}>
        <div className={negativeStyles.sprocketEdge} aria-hidden="true">
          {Array.from({ length: SPROCKET_COUNT }).map((_, i) => (
            <span key={i} className={negativeStyles.sprocketHole} />
          ))}
        </div>

        <div className="flex items-center justify-between mb-2 pl-0.5">
          <label htmlFor="negative-prompt" className="font-sans text-xs text-muted-warm">
            Exposure
          </label>
          {onAssist && (
            <button
              type="button"
              onClick={onAssist}
              disabled={disabled || assistLoading || !value.trim()}
              className="font-sans text-xs text-amber-accent hover:text-safelight transition-colors min-h-11 px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-accent rounded disabled:opacity-50"
              aria-label="Safelight assist — refine your prompt"
            >
              {assistLoading ? "Reading light…" : "Safelight assist"}
            </button>
          )}
        </div>

        <textarea
          id="negative-prompt"
          className={negativeStyles.textarea}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="What do you want to expose today?"
          disabled={disabled}
          rows={compact ? 2 : 4}
        />
      </div>

      <div className="mt-2">
        <button
          type="button"
          onClick={() => setShowMask((v) => !v)}
          className="font-sans text-xs text-muted-warm hover:text-cream-text min-h-11 px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-accent rounded"
          aria-expanded={showMask}
        >
          {showMask ? "Hide mask-out" : "Mask out — keep out of frame"}
        </button>

        {showMask && onNegativeChange && (
          <div className={`${negativeStyles.negativeCard} mt-2 !py-3 !px-3 !pl-3`}>
            <label htmlFor="mask-out-prompt" className="sr-only">
              Elements to keep out of the exposure
            </label>
            <textarea
              id="mask-out-prompt"
              className={`${negativeStyles.textarea} !min-h-[3rem]`}
              value={negativePrompt}
              onChange={(e) => onNegativeChange(e.target.value)}
              placeholder="Blur, watermark, extra fingers, harsh shadows…"
              disabled={disabled}
              rows={2}
            />
          </div>
        )}
      </div>
    </div>
  );
}