"use client";

import React from "react";

export function Toggle({
  label = "",
  checked = false,
  onChange,
  className = "",
}) {
  return (
    <label className={`inline-flex items-center justify-between w-full cursor-pointer select-none ${className}`}>
      {label && <span className="text-xs font-medium text-secondary">{label}</span>}
      <div className="relative inline-block w-9 h-5">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange && onChange(e.target.checked)}
          className="sr-only peer"
        />
        <div className="w-9 h-5 bg-surface border border-subtle rounded-full transition-colors duration-200 peer-checked:bg-accent peer-checked:border-accent
          after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-text-muted after:rounded-full after:h-4 after:w-4 after:transition-all after:duration-200
          peer-checked:after:translate-x-4 peer-checked:after:bg-accent-contrast"></div>
      </div>
    </label>
  );
}
