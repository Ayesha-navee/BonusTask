"use client";

import React, { useState } from "react";
import { Slider } from "../ui/Slider";
import { ChevronDown, RefreshCw } from "lucide-react";

export function AdvancedSettings({
  seed = "",
  setSeed,
  guidance = 7.5,
  setGuidance,
  steps = 30,
  setSteps,
  className = "",
}) {
  const [isOpen, setIsOpen] = useState(false);

  const randomizeSeed = () => {
    const randomVal = Math.floor(Math.random() * 999999999);
    setSeed && setSeed(String(randomVal));
  };

  return (
    <div className={`border border-subtle rounded-xl bg-surface/30 overflow-hidden ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 text-xs font-semibold text-secondary hover:text-primary cursor-pointer outline-none focus-visible:bg-surface transition-colors duration-150"
      >
        <span>Advanced Settings</span>
        <ChevronDown className={`w-4 h-4 text-secondary transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="px-4 pb-4 pt-2 border-t border-subtle bg-base/10 space-y-4 animate-in fade-in slide-in-from-top-1 duration-200">
          {/* Seed Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-secondary flex items-center justify-between">
              <span>Seed</span>
              <button
                type="button"
                onClick={randomizeSeed}
                className="text-[10px] text-accent font-semibold hover:text-accent-hover flex items-center gap-1 cursor-pointer active:scale-95 outline-none focus-visible:outline-2 focus-visible:outline-accent"
              >
                <RefreshCw className="w-2.5 h-2.5" />
                <span>Random</span>
              </button>
            </label>
            <div className="relative">
              <input
                type="number"
                value={seed}
                onChange={(e) => setSeed && setSeed(e.target.value)}
                placeholder="Random seed (e.g. 5241029)"
                className="w-full px-3 py-2 bg-surface border border-subtle rounded-lg text-xs text-primary focus:outline-none focus:border-accent transition-all duration-150 focus-visible:outline-2 focus-visible:outline-accent"
              />
            </div>
          </div>

          {/* Guidance Scale Slider */}
          <Slider
            label="Guidance Scale"
            min={1.0}
            max={20.0}
            step={0.5}
            value={guidance}
            onChange={setGuidance}
          />

          {/* Steps Slider */}
          <Slider
            label="Steps"
            min={10}
            max={100}
            step={1}
            value={steps}
            onChange={setSteps}
          />
        </div>
      )}
    </div>
  );
}
