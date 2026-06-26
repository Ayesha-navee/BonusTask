"use client";

import React from "react";
import { Dropdown } from "../ui/Dropdown";
import { ThemeToggle } from "../theme/ThemeToggle";
import { Avatar } from "../ui/Avatar";
import { Coins, Settings as SettingsIcon } from "lucide-react";

export function TopBar({
  model = "auto",
  setModel,
  models = [],
  credits = 80,
  onToggleSettings, // For tablet settings drawer toggle
  className = "",
}) {
  return (
    <header
      className={`w-full h-16 border-b border-subtle bg-base flex items-center justify-between px-6 z-30 ${className}`}
    >
      {/* MOBILE ( < 768px ) View: Logo + Theme Toggle + Avatar */}
      <div className="flex md:hidden items-center justify-between w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
            <span className="text-accent-contrast font-bold text-sm">L</span>
          </div>
          <span className="text-sm font-semibold tracking-wider text-primary">LUMORA</span>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Avatar />
        </div>
      </div>

      {/* TABLET & DESKTOP ( >= 768px ) View */}
      <div className="hidden md:flex items-center justify-between w-full">
        {/* Left Side: Model Selector + Credits */}
        <div className="flex items-center gap-4">
          <Dropdown
            options={models}
            value={model}
            onChange={setModel}
            align="left"
          />
          {/* Credits indicator */}
          <div className="flex items-center gap-1.5 px-3 py-1 bg-surface border border-subtle rounded-full text-xs text-secondary font-medium select-none shadow-sm">
            <Coins className="w-3.5 h-3.5 text-accent" />
            <span>{credits} / 100 Credits</span>
          </div>
        </div>

        {/* Right Side: Settings Toggle (Tablet Only) + Theme Toggle + Avatar */}
        <div className="flex items-center gap-4">
          {/* Settings button for tablet viewport */}
          <button
            type="button"
            onClick={onToggleSettings}
            className="flex lg:hidden items-center gap-1.5 px-3 py-1.5 rounded-full border border-subtle bg-surface text-secondary hover:text-primary hover:border-default transition-all duration-150 text-xs font-semibold cursor-pointer active:scale-95 outline-none focus-visible:outline-2 focus-visible:outline-accent"
          >
            <SettingsIcon className="w-3.5 h-3.5 text-accent" />
            <span>Settings</span>
          </button>
          
          <ThemeToggle className="lg:block hidden" />
          <Avatar className="lg:block hidden" />
        </div>
      </div>
    </header>
  );
}
