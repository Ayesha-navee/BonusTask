"use client";

import React from "react";
import { Sparkles, Brush, Maximize2, Film, Library, Settings, Compass } from "lucide-react";
import { Tooltip } from "../ui/Tooltip";
import { ThemeToggle } from "../theme/ThemeToggle";
import { Avatar } from "../ui/Avatar";

export function IconRail({
  activeTool = "image",
  setActiveTool,
  onToggleSettings, // For tablet settings drawer toggle
  className = "",
}) {
  const tools = [
    { id: "image", label: "Generate", icon: Sparkles, tooltip: "Text to Image" },
    { id: "edit", label: "Edit & Brush", icon: Brush, tooltip: "Inpaint / Edit Image" },
    { id: "enhance", label: "Enhance", icon: Maximize2, tooltip: "Upscale & Enhance" },
    { id: "video", label: "Video", icon: Film, tooltip: "Text to Video" },
    { id: "library", label: "Library", icon: Library, tooltip: "Assets & History" },
  ];

  return (
    <>
      {/* DESKTOP SIDE RAIL: >= 1024px */}
      <aside className={`fixed top-0 left-0 h-full w-[72px] bg-sidebar border-r border-subtle flex-col justify-between py-6 items-center z-40 lg:flex hidden ${className}`}>
        {/* Top Logo */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shadow-md shadow-accent/15 cursor-pointer">
            <span className="text-accent-contrast font-extrabold text-lg select-none">L</span>
          </div>
          <span className="text-[10px] font-bold text-accent tracking-widest uppercase">Lumora</span>
        </div>

        {/* Tools Rail */}
        <nav className="flex flex-col gap-5 items-center w-full">
          {tools.map((tool) => {
            const Icon = tool.icon;
            const isActive = activeTool === tool.id;
            return (
              <Tooltip key={tool.id} content={tool.tooltip} position="right">
                <button
                  type="button"
                  onClick={() => setActiveTool(tool.id)}
                  className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 outline-none cursor-pointer active:scale-90 relative ${
                    isActive
                      ? "bg-accent/15 text-accent"
                      : "text-secondary hover:bg-surface hover:text-primary"
                  }`}
                  aria-label={tool.label}
                >
                  <Icon className="w-5.5 h-5.5" />
                  {/* Subtle active indicator pill */}
                  {isActive && (
                    <div className="absolute left-0 w-1 h-5 bg-accent rounded-r-full" />
                  )}
                </button>
              </Tooltip>
            );
          })}
        </nav>

        {/* Bottom Pinned: Theme Toggle + Profile Avatar */}
        <div className="flex flex-col items-center gap-5">
          <ThemeToggle />
          <Avatar />
        </div>
      </aside>

      {/* TABLET BOTTOM BAR: 768px - 1023px */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-sidebar border-t border-subtle px-6 items-center justify-around z-40 md:flex lg:hidden hidden">
        {tools.map((tool) => {
          const Icon = tool.icon;
          const isActive = activeTool === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => setActiveTool(tool.id)}
              className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-lg transition-all duration-200 active:scale-90 ${
                isActive ? "text-accent font-semibold" : "text-secondary hover:text-primary"
              }`}
              aria-label={tool.label}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[9px] tracking-wide">{tool.label}</span>
            </button>
          );
        })}
        {/* Tablet settings toggle */}
        <button
          type="button"
          onClick={onToggleSettings}
          className="flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-lg text-secondary hover:text-primary active:scale-90"
          aria-label="Settings"
        >
          <Settings className="w-5 h-5" />
          <span className="text-[9px] tracking-wide">Settings</span>
        </button>
      </nav>
    </>
  );
}
