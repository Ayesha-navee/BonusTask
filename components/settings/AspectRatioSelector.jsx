"use client";

import React from "react";
import { Square, Tv, Smartphone, LayoutGrid } from "lucide-react";

const RATIOS = [
  { value: "1:1", label: "1:1 Square", icon: Square },
  { value: "16:9", label: "16:9 Cinema", icon: Tv },
  { value: "9:16", label: "9:16 Portrait", icon: Smartphone },
  { value: "4:3", label: "4:3 Classic", icon: LayoutGrid },
];

export function AspectRatioSelector({ value = "1:1", onChange, className = "" }) {
  return (
    <div className={`space-y-2 ${className}`}>
      <span className="text-xs font-medium text-secondary">Aspect Ratio</span>
      <div className="grid grid-cols-2 gap-2">
        {RATIOS.map((ratio) => {
          const Icon = ratio.icon;
          const isActive = ratio.value === value;
          return (
            <button
              key={ratio.value}
              onClick={() => onChange && onChange(ratio.value)}
              className={`flex items-center gap-2.5 px-3 py-2 border rounded-xl text-left transition-all duration-150 cursor-pointer active:scale-[0.97] outline-none focus-visible:outline-2 focus-visible:outline-accent ${
                isActive
                  ? "bg-accent/15 border-accent text-primary font-semibold"
                  : "bg-surface border-subtle text-secondary hover:border-default hover:text-primary"
              }`}
            >
              <Icon className={`w-4.5 h-4.5 transition-colors ${isActive ? "text-accent" : "text-muted"}`} />
              <span className="text-xs">{ratio.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
