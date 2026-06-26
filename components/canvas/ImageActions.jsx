"use client";

import React from "react";
import { Download, RefreshCw, Trash2, Maximize2 } from "lucide-react";
import { Tooltip } from "../ui/Tooltip";

export function ImageActions({
  onDownload,
  onUpscale,
  onVariation,
  onDelete,
  className = "",
}) {
  return (
    <div className={`flex items-center gap-1 p-1.5 bg-elevated/90 backdrop-blur-md rounded-full border border-default shadow-lg transition-opacity duration-200 ${className}`}>
      {onDownload && (
        <Tooltip content="Download" position="top">
          <button
            type="button"
            onClick={onDownload}
            className="p-1.5 rounded-full text-secondary hover:text-primary hover:bg-surface active:scale-90 cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-accent"
            aria-label="Download image"
          >
            <Download className="w-4 h-4" />
          </button>
        </Tooltip>
      )}

      {onUpscale && (
        <Tooltip content="Enhance & Upscale" position="top">
          <button
            type="button"
            onClick={onUpscale}
            className="p-1.5 rounded-full text-secondary hover:text-primary hover:bg-surface active:scale-90 cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-accent"
            aria-label="Upscale image"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </Tooltip>
      )}

      {onVariation && (
        <Tooltip content="Generate Variation" position="top">
          <button
            type="button"
            onClick={onVariation}
            className="p-1.5 rounded-full text-secondary hover:text-primary hover:bg-surface active:scale-90 cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-accent"
            aria-label="Generate variation"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </Tooltip>
      )}

      {onDelete && (
        <Tooltip content="Delete" position="top">
          <button
            type="button"
            onClick={onDelete}
            className="p-1.5 rounded-full text-secondary hover:text-accent hover:bg-accent/10 active:scale-90 cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-accent"
            aria-label="Delete image"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </Tooltip>
      )}
    </div>
  );
}
