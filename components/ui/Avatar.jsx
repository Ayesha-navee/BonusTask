"use client";

import React, { useState, useRef, useEffect } from "react";
import { User, LogOut, Shield, Compass } from "lucide-react";

export function Avatar({ className = "" }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-9 h-9 rounded-full bg-accent/20 border border-subtle overflow-hidden flex items-center justify-center hover:border-accent transition-all duration-150 cursor-pointer active:scale-95 outline-none focus-visible:outline-2 focus-visible:outline-accent"
        aria-label="User profile menu"
      >
        <span className="text-xs font-bold text-accent">LM</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 bottom-full lg:bottom-auto lg:top-full mb-2 lg:mb-0 lg:mt-2 w-48 bg-elevated border border-default rounded-xl shadow-lg py-1 z-50 animate-in fade-in slide-in-from-bottom-2 duration-150">
          <div className="px-4 py-2 border-b border-subtle">
            <p className="text-xs font-semibold text-primary">Lumora Explorer</p>
            <p className="text-[10px] text-secondary truncate">explorer@lumora.ai</p>
          </div>
          <ul className="py-1">
            <li>
              <button className="w-full text-left px-4 py-1.5 text-xs text-secondary hover:bg-surface hover:text-primary flex items-center gap-2 outline-none">
                <User className="w-3.5 h-3.5" />
                <span>My Profile</span>
              </button>
            </li>
            <li>
              <button className="w-full text-left px-4 py-1.5 text-xs text-secondary hover:bg-surface hover:text-primary flex items-center gap-2 outline-none">
                <Compass className="w-3.5 h-3.5" />
                <span>Gallery</span>
              </button>
            </li>
            <li>
              <button className="w-full text-left px-4 py-1.5 text-xs text-secondary hover:bg-surface hover:text-primary flex items-center gap-2 outline-none">
                <Shield className="w-3.5 h-3.5" />
                <span>API Keys</span>
              </button>
            </li>
            <li className="border-t border-subtle mt-1 pt-1">
              <button className="w-full text-left px-4 py-1.5 text-xs text-accent hover:bg-surface flex items-center gap-2 font-medium outline-none">
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
