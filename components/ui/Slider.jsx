"use client";

import React from "react";

export function Slider({
  label = "",
  min = 1,
  max = 100,
  step = 1,
  value = 50,
  onChange,
  className = "",
}) {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="flex items-center justify-between text-xs font-medium">
        <span className="text-secondary">{label}</span>
        <span className="text-primary font-semibold">{value}</span>
      </div>
      <div className="relative flex items-center group w-full py-1">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange && onChange(Number(e.target.value))}
          className="w-full h-1 bg-surface border border-subtle rounded-full appearance-none cursor-pointer outline-none transition-all duration-150 focus-visible:outline-2 focus-visible:outline-accent"
          style={{
            background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${percentage}%, var(--bg-surface) ${percentage}%, var(--bg-surface) 100%)`,
          }}
        />
        <style jsx>{`
          input[type="range"]::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: var(--accent-contrast);
            border: 2px solid var(--accent);
            cursor: pointer;
            transition: transform 100ms, background 100ms;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
          }
          input[type="range"]::-webkit-slider-thumb:hover {
            transform: scale(1.15);
            background: var(--accent);
            border-color: var(--accent-hover);
          }
          input[type="range"]::-moz-range-thumb {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: var(--accent-contrast);
            border: 2px solid var(--accent);
            cursor: pointer;
            transition: transform 100ms, background 100ms;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
          }
          input[type="range"]::-moz-range-thumb:hover {
            transform: scale(1.15);
            background: var(--accent);
            border-color: var(--accent-hover);
          }
        `}</style>
      </div>
    </div>
  );
}
