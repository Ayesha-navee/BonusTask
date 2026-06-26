"use client";

import React from "react";
import shimmerStyles from "@/styles/shimmer.module.css";

export function LoadingShimmer({ aspectRatio = "1:1", className = "" }) {
  const ratioClasses = {
    "1:1": "aspect-square",
    "16:9": "aspect-[16/9]",
    "9:16": "aspect-[9/16]",
    "4:3": "aspect-[4/3]",
  };

  const currentRatioClass = ratioClasses[aspectRatio] || "aspect-square";

  return (
    <div className={`w-full max-w-lg mx-auto rounded-2xl border border-default overflow-hidden bg-surface relative flex flex-col justify-between p-6 ${currentRatioClass} ${className}`}>
      {/* Shimmer background */}
      <div className={`absolute inset-0 ${shimmerStyles.shimmer}`} />

      {/* Styled mock skeletons */}
      <div className="z-10 space-y-2">
        <div className="h-4 w-28 bg-base/60 rounded-full animate-pulse" />
        <div className="h-3 w-48 bg-base/40 rounded-full animate-pulse" />
      </div>

      {/* Bottom controls placeholders */}
      <div className="z-10 flex items-center justify-between mt-auto">
        <div className="h-5 w-16 bg-base/40 rounded-full animate-pulse" />
        <div className="h-7 w-24 bg-accent/30 rounded-full animate-pulse" />
      </div>
    </div>
  );
}
