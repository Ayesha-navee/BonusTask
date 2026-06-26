"use client";

import React, { useState } from "react";
import { AspectRatioSelector } from "../settings/AspectRatioSelector";
import { StylePresetRow } from "../settings/StylePresetRow";
import { AdvancedSettings } from "../settings/AdvancedSettings";
import { X, ChevronDown, Plus, Minus } from "lucide-react";

// Reusable SettingsSection component
function SettingsSection({ title, children, defaultOpen = true }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-subtle py-4">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-xs font-semibold text-secondary hover:text-primary transition-colors cursor-pointer outline-none"
      >
        <span className="uppercase tracking-wider">{title}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-text-muted transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && <div className="mt-3.5 space-y-4 animate-in fade-in slide-in-from-top-1 duration-150">{children}</div>}
    </div>
  );
}

export function SettingsPanel({
  isOpen = false,
  onClose,
  aspectRatio = "1:1",
  setAspectRatio,
  stylePreset = "",
  setStylePreset,
  stylePresets = [],
  imageCount = 1,
  setImageCount,
  seed = "",
  setSeed,
  guidance = 7.5,
  setGuidance,
  steps = 30,
  setSteps,
  className = "",
}) {
  const handleIncrement = () => {
    if (imageCount < 4) setImageCount(imageCount + 1);
  };

  const handleDecrement = () => {
    if (imageCount > 1) setImageCount(imageCount - 1);
  };

  const innerContent = (
    <div className="flex flex-col h-full bg-sidebar">
      {/* Title / Header */}
      <div className="px-5 py-4 border-b border-subtle flex items-center justify-between">
        <h2 className="text-sm font-semibold tracking-wide text-primary uppercase">Configuration</h2>
        {(onClose) && (
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full text-secondary hover:text-primary hover:bg-surface active:scale-95 lg:hidden cursor-pointer"
            aria-label="Close settings"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Scrollable Form Content */}
      <div className="flex-1 overflow-y-auto px-5 py-2 space-y-4 scrollbar-thin">
        {/* Aspect Ratio */}
        <SettingsSection title="Canvas Format">
          <AspectRatioSelector value={aspectRatio} onChange={setAspectRatio} />
        </SettingsSection>

        {/* Style Preset */}
        <SettingsSection title="Aesthetic Style">
          <StylePresetRow
            presets={stylePresets}
            value={stylePreset}
            onChange={setStylePreset}
          />
        </SettingsSection>

        {/* Number of Images Stepper */}
        <SettingsSection title="Batch Output">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-primary">Number of Images</span>
              <span className="text-[10px] text-secondary">Batch generations (1 to 4)</span>
            </div>
            <div className="flex items-center gap-1 bg-surface border border-subtle rounded-full p-1 shadow-sm">
              <button
                type="button"
                onClick={handleDecrement}
                disabled={imageCount <= 1}
                className="p-1 rounded-full text-secondary hover:text-primary hover:bg-elevated disabled:opacity-30 disabled:pointer-events-none active:scale-90 cursor-pointer"
                aria-label="Decrease image count"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center text-xs font-bold text-primary select-none">{imageCount}</span>
              <button
                type="button"
                onClick={handleIncrement}
                disabled={imageCount >= 4}
                className="p-1 rounded-full text-secondary hover:text-primary hover:bg-elevated disabled:opacity-30 disabled:pointer-events-none active:scale-90 cursor-pointer"
                aria-label="Increase image count"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </SettingsSection>

        {/* Advanced Settings collapsible section */}
        <div className="py-4">
          <AdvancedSettings
            seed={seed}
            setSeed={setSeed}
            guidance={guidance}
            setGuidance={setGuidance}
            steps={steps}
            setSteps={setSteps}
          />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. DESKTOP STATIC RIGHT SIDEBAR: >= 1024px */}
      <aside className={`w-[340px] border-l border-subtle bg-sidebar overflow-hidden flex-shrink-0 lg:block hidden h-full ${className}`}>
        {innerContent}
      </aside>

      {/* 2. TABLET DRAWER: 768px - 1023px (Slide over from right) */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-200 ease-in-out md:flex lg:hidden hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop overlay */}
        <div
          onClick={onClose}
          className="absolute inset-0 bg-base/60 backdrop-blur-sm"
        />
        {/* Sliding Panel */}
        <div
          className={`absolute right-0 top-0 bottom-0 w-[340px] shadow-2xl border-l border-subtle transform transition-transform duration-200 ease-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {innerContent}
        </div>
      </div>

      {/* 3. MOBILE BOTTOM SHEET: < 768px (Full screen / bottom-up slider) */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-200 ease-in-out md:hidden flex flex-col justify-end ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop overlay */}
        <div
          onClick={onClose}
          className="absolute inset-0 bg-base/80 backdrop-blur-sm"
        />
        {/* Sliding Bottom Sheet */}
        <div
          className={`relative max-h-[92vh] w-full rounded-t-2xl shadow-2xl border-t border-subtle transform transition-transform duration-200 ease-out overflow-hidden ${
            isOpen ? "translate-y-0" : "translate-y-full"
          }`}
        >
          {innerContent}
        </div>
      </div>
    </>
  );
}
