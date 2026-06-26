"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

export function Dropdown({
  options = [],
  value = "",
  onChange,
  className = "",
  align = "left",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggle = () => setIsOpen(!isOpen);

  const handleSelect = (val) => {
    onChange && onChange(val);
    setIsOpen(false);
  };

  return (
    <div className={`relative inline-block ${className}`} ref={containerRef}>
      <button
        onClick={handleToggle}
        className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-default bg-surface hover:bg-elevated text-primary text-sm font-medium transition-all duration-150 active:scale-[0.98] outline-none cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span>{selectedOption ? selectedOption.label : "Select"}</span>
        <ChevronDown className={`w-4.5 h-4.5 text-secondary transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <ul
          className={`absolute z-50 mt-1.5 min-w-[200px] bg-elevated border border-default rounded-xl shadow-lg py-1 transition-all duration-200 ${
            align === "right" ? "right-0" : "left-0"
          }`}
          role="listbox"
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <li
                key={option.value}
                onClick={() => handleSelect(option.value)}
                className={`px-4 py-2 text-sm cursor-pointer select-none transition-colors duration-150 flex items-center justify-between ${
                  isSelected
                    ? "bg-accent/10 text-accent font-semibold"
                    : "text-secondary hover:bg-surface hover:text-primary"
                }`}
                role="option"
                aria-selected={isSelected}
              >
                <span>{option.label}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
