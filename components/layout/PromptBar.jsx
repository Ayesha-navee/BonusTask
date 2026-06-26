"use client";

import React, { useRef, useEffect } from "react";
import { Sparkles, Paperclip, ArrowUp, X, Sparkle } from "lucide-react";
import { Tooltip } from "../ui/Tooltip";

export function PromptBar({
  value = "",
  onChange,
  onGenerate,
  isLoading = false,
  magicLoading = false,
  onMagicPrompt,
  referenceImage = null,
  onAttachImage,
  onClearReference,
  aspectRatio = "1:1",
  onCycleAspectRatio,
  className = "",
}) {
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  // Auto-grow logic for textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 180)}px`;
    }
  }, [value]);

  const handleKeyDown = (e) => {
    // Submit on Enter (without shift key)
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (value.trim() && !isLoading) {
        onGenerate && onGenerate();
      }
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file && onAttachImage) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onAttachImage(reader.result); // Base64 URL
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className={`w-full max-w-3xl mx-auto px-4 z-20 ${className}`}>
      {/* Attached image preview bar */}
      {referenceImage && (
        <div className="mb-2 flex items-center gap-2 bg-surface/80 border border-subtle backdrop-blur-md rounded-xl p-1.5 pl-3 w-fit animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="w-8 h-8 rounded-lg bg-cover bg-center border border-subtle overflow-hidden" style={{ backgroundImage: `url(${referenceImage})` }} />
          <span className="text-[10px] font-medium text-secondary">Attached reference image</span>
          <button
            type="button"
            onClick={onClearReference}
            className="p-1 rounded-full text-secondary hover:text-primary hover:bg-elevated cursor-pointer"
            aria-label="Remove reference image"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main prompt box */}
      <div className="relative border border-default bg-elevated/70 backdrop-blur-lg shadow-lg hover:shadow-xl focus-within:border-accent/60 focus-within:shadow-accent/5 rounded-2xl p-2.5 transition-all duration-200 flex flex-col gap-2">
        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          onChange={(e) => onChange && onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe what you want to create..."
          disabled={isLoading}
          className="w-full resize-none bg-transparent border-0 p-1.5 focus:ring-0 focus:outline-none text-primary placeholder-text-muted text-sm leading-relaxed overflow-y-auto"
        />

        {/* Action icons bar */}
        <div className="flex items-center justify-between border-t border-subtle/40 pt-2 px-1">
          {/* Left Actions: Attach, Magic Enhance */}
          <div className="flex items-center gap-1.5">
            {/* Hidden Input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            <Tooltip content="Attach Image Reference" position="top">
              <button
                type="button"
                onClick={triggerFileSelect}
                className="p-2 rounded-full text-secondary hover:text-primary hover:bg-surface active:scale-90 transition-all duration-150 cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-accent"
                aria-label="Attach reference image"
              >
                <Paperclip className="w-4.5 h-4.5" />
              </button>
            </Tooltip>

            <Tooltip content="Refine Prompt (Magic Assist)" position="top">
              <button
                type="button"
                onClick={onMagicPrompt}
                disabled={magicLoading || !value.trim()}
                className={`p-2 rounded-full transition-all duration-150 cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-accent ${
                  magicLoading
                    ? "text-accent bg-accent/10 animate-pulse"
                    : "text-secondary hover:text-primary hover:bg-surface disabled:opacity-30 disabled:pointer-events-none active:scale-90"
                }`}
                aria-label="Enhance prompt"
              >
                <Sparkle className={`w-4.5 h-4.5 ${magicLoading ? "animate-spin" : ""}`} />
              </button>
            </Tooltip>
          </div>

          {/* Right Actions: Quick Aspect Ratio, Generate CTA */}
          <div className="flex items-center gap-3">
            {/* Aspect Ratio cycling button */}
            <Tooltip content="Quick Aspect Ratio" position="top">
              <button
                type="button"
                onClick={onCycleAspectRatio}
                className="px-3 py-1 rounded-full border border-subtle bg-surface text-secondary hover:text-primary hover:border-default transition-all duration-150 text-xs font-semibold select-none cursor-pointer active:scale-95 outline-none focus-visible:outline-2 focus-visible:outline-accent"
              >
                {aspectRatio}
              </button>
            </Tooltip>

            {/* Primary Generate Button */}
            <button
              type="button"
              onClick={onGenerate}
              disabled={isLoading || !value.trim()}
              className="h-9 w-9 rounded-full bg-accent text-accent-contrast hover:bg-accent-hover flex items-center justify-center shadow-md transition-all duration-150 active:scale-[0.93] disabled:opacity-40 disabled:pointer-events-none cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-accent"
              aria-label="Generate Image"
            >
              <ArrowUp className="w-5 h-5 text-accent-contrast stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
