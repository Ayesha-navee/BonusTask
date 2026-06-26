"use client";

import React, { useState, useEffect } from "react";
import { ImageActions } from "./ImageActions";
import { EmptyState } from "./EmptyState";
import { Film, Eye, Sparkles } from "lucide-react";

export function ResultViewer({
  images = [],
  activeImage = null,
  setActiveImage,
  onDownload,
  onUpscale,
  onVariation,
  onDelete,
  aspectRatio = "1:1",
  className = "",
}) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(false);
  }, [activeImage?.id, activeImage?.url]);

  if (!activeImage) {
    return <EmptyState className="my-auto" />;
  }

  const ratioClasses = {
    "1:1": "aspect-square",
    "16:9": "aspect-[16/9]",
    "9:16": "aspect-[9/16]",
    "4:3": "aspect-[4/3]",
  };

  const currentRatioClass = ratioClasses[activeImage.aspectRatio || aspectRatio] || "aspect-square";

  return (
    <div className={`w-full flex flex-col items-center gap-4 ${className}`}>
      {/* Centered Main Image Container */}
      <div className="relative group w-full max-w-xl mx-auto rounded-2xl border border-default bg-canvas-bg shadow-sm overflow-hidden transition-all duration-200">
        <div className={`w-full overflow-hidden flex items-center justify-center ${currentRatioClass}`}>
          {activeImage.type === "video" ? (
            <video
              src={activeImage.url}
              autoPlay
              loop
              muted
              playsInline
              onLoadedData={() => setIsLoaded(true)}
              className={`w-full h-full object-cover transition-all duration-300 transform ${
                isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-[0.98]"
              }`}
            />
          ) : (
            <img
              src={activeImage.url}
              alt={activeImage.prompt || "Generated result"}
              onLoad={() => setIsLoaded(true)}
              className={`w-full h-full object-cover transition-all duration-300 transform ${
                isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-[0.98]"
              }`}
            />
          )}
        </div>

        {/* Video Icon Badge */}
        {activeImage.type === "video" && (
          <div className="absolute top-3 left-3 bg-base/80 backdrop-blur-md border border-subtle text-primary p-1.5 rounded-lg flex items-center gap-1 text-[10px] font-bold shadow-sm">
            <Film className="w-3.5 h-3.5 text-accent" />
            <span>VIDEO</span>
          </div>
        )}

        {/* Hover-revealed action overlay */}
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
          <ImageActions
            onDownload={() => onDownload && onDownload(activeImage)}
            onUpscale={activeImage.type !== "video" ? () => onUpscale && onUpscale(activeImage) : null}
            onVariation={() => onVariation && onVariation(activeImage)}
            onDelete={() => onDelete && onDelete(activeImage)}
          />
        </div>
      </div>

      {/* Thumbnail Switcher for batch outputs */}
      {images.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto py-2 px-4 max-w-full justify-center">
          {images.map((img) => {
            const isSelected = img.id === activeImage.id;
            return (
              <button
                key={img.id}
                onClick={() => setActiveImage && setActiveImage(img)}
                className={`relative w-12 h-12 rounded-xl overflow-hidden border transition-all duration-150 active:scale-90 flex-shrink-0 cursor-pointer ${
                  isSelected
                    ? "border-accent ring-2 ring-accent/20 scale-105"
                    : "border-subtle hover:border-default"
                }`}
              >
                <img
                  src={img.thumbnailUrl || img.url}
                  alt="Thumbnail"
                  className="w-full h-full object-cover"
                />
                {img.type === "video" && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <Film className="w-3 h-3 text-white" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
