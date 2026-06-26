"use client";

import React, { useRef } from "react";
import { Chip } from "../ui/Chip";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function StylePresetRow({
  presets = [],
  value = "",
  onChange,
  className = "",
}) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 150;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-secondary">Style Preset</span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => scroll("left")}
            className="p-1 rounded bg-surface hover:bg-elevated border border-subtle text-secondary hover:text-primary active:scale-90 cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-accent"
            aria-label="Scroll style presets left"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            className="p-1 rounded bg-surface hover:bg-elevated border border-subtle text-secondary hover:text-primary active:scale-90 cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-accent"
            aria-label="Scroll style presets right"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto pb-1 scrollbar-none scroll-smooth whitespace-nowrap"
      >
        {presets.map((preset) => {
          const isActive = preset === value;
          return (
            <Chip
              key={preset}
              variant={isActive ? "active" : "selectable"}
              onClick={() => onChange && onChange(preset)}
            >
              {preset}
            </Chip>
          );
        })}
      </div>
    </div>
  );
}
