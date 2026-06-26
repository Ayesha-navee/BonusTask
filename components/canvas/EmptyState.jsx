"use client";

import React from "react";
import { Sparkles } from "lucide-react";

export function EmptyState({ className = "" }) {
  return (
    <div className={`flex flex-col items-center justify-center text-center p-8 max-w-md mx-auto select-none ${className}`}>
      {/* Minimal geometric illustration */}
      <div className="relative w-32 h-32 mb-8 flex items-center justify-center">
        {/* Concentric circles */}
        <div className="absolute inset-0 rounded-full border border-subtle bg-surface/20 animate-pulse" style={{ animationDuration: "3s" }} />
        <div className="absolute inset-4 rounded-full border border-subtle bg-surface/40" />
        <div className="absolute inset-8 rounded-full border border-default bg-surface/65" />
        
        {/* Glowing center accent */}
        <div className="absolute w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shadow-sm">
          <Sparkles className="w-4 h-4 text-accent" />
        </div>

        {/* Framing line rules */}
        <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-subtle/20 -translate-x-1/2" />
        <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-subtle/20 -translate-y-1/2" />
      </div>

      <h3 className="text-xl md:text-2xl font-semibold text-primary mb-2 leading-tight">Start Creating with Lumora</h3>
      <p className="text-xs md:text-sm text-secondary leading-relaxed max-w-xs">
        Enter a prompt at the bottom. Tweak styles, guidance scales, and parameters to mold your masterpiece.
      </p>
    </div>
  );
}
