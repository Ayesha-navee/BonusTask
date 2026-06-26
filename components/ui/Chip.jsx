"use client";

import React from "react";

export function Chip({
  children,
  variant = "default", // default, selectable, active
  className = "",
  onClick,
  ...props
}) {
  let baseStyles = "inline-flex items-center gap-1.5 rounded-full text-xs font-medium px-3 py-1 transition-all duration-150 select-none border";
  let variantStyles = "";

  switch (variant) {
    case "default":
      variantStyles = "bg-surface border-subtle text-secondary";
      break;
    case "selectable":
      variantStyles = "bg-surface border-subtle text-secondary hover:border-default hover:text-primary cursor-pointer active:scale-[0.97]";
      break;
    case "active":
      // An elegant chip: uses low opacity accent bg or solid accent border
      variantStyles = "bg-surface border-accent text-primary font-semibold shadow-sm";
      break;
  }

  return (
    <span
      className={`${baseStyles} ${variantStyles} ${className}`}
      onClick={variant === "selectable" ? onClick : undefined}
      role={variant === "selectable" ? "button" : undefined}
      tabIndex={variant === "selectable" ? 0 : undefined}
      onKeyDown={
        variant === "selectable"
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick && onClick(e);
              }
            }
          : undefined
      }
      {...props}
    >
      {children}
    </span>
  );
}
