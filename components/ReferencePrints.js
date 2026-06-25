"use client";

import { useCallback, useRef } from "react";
import Image from "next/image";
import refStyles from "@/styles/reference-prints.module.css";

const MAX_REFS = 3;

/**
 * Reference print uploads — Magnific-style visual guidance (mock, client-side only).
 * @param {{ references: Array<{ id: string, url: string, name: string }>, onChange: (refs: Array) => void, disabled?: boolean }} props
 */
export default function ReferencePrints({ references, onChange, disabled = false }) {
  const inputRef = useRef(null);

  const handleFiles = useCallback(
    (files) => {
      const remaining = MAX_REFS - references.length;
      if (remaining <= 0) return;

      const picked = Array.from(files).slice(0, remaining);
      const newRefs = picked.map((file) => ({
        id: `${Date.now()}-${file.name}`,
        url: URL.createObjectURL(file),
        name: file.name,
      }));

      onChange([...references, ...newRefs]);
    },
    [references, onChange]
  );

  const removeRef = useCallback(
    (id) => {
      const target = references.find((r) => r.id === id);
      if (target?.url) URL.revokeObjectURL(target.url);
      onChange(references.filter((r) => r.id !== id));
    },
    [references, onChange]
  );

  return (
    <div className={refStyles.container}>
      <div className="flex items-center justify-between mb-2">
        <span className="font-sans text-xs text-muted-warm uppercase tracking-wider">
          Reference prints
        </span>
        <span className="font-sans text-[0.65rem] text-muted-warm">
          {references.length}/{MAX_REFS}
        </span>
      </div>

      <div className={refStyles.grid}>
        {references.map((ref) => (
          <div key={ref.id} className={refStyles.thumb}>
            <Image
              src={ref.url}
              alt={`Reference print: ${ref.name}`}
              fill
              sizes="64px"
              className="object-cover"
              unoptimized
            />
            <button
              type="button"
              onClick={() => removeRef(ref.id)}
              disabled={disabled}
              aria-label={`Remove reference ${ref.name}`}
              className={refStyles.removeBtn}
            >
              ×
            </button>
          </div>
        ))}

        {references.length < MAX_REFS && (
          <button
            type="button"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
            className={refStyles.addBtn}
            aria-label="Add reference print"
          >
            <span aria-hidden="true">+</span>
            <span className="text-[0.6rem] mt-0.5">Add</span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        onChange={(e) => {
          if (e.target.files?.length) handleFiles(e.target.files);
          e.target.value = "";
        }}
      />

      <p className="font-sans text-[0.65rem] text-muted-warm mt-2 leading-relaxed">
        Guide style, composition, or mood
      </p>
    </div>
  );
}
