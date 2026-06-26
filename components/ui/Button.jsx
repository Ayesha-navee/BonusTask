"use client";

import React from "react";

export function Button({
  children,
  variant = "primary", // primary, ghost, icon, secondary
  type = "button",
  className = "",
  disabled = false,
  onClick,
  ...props
}) {
  let baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-accent active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none";
  let variantStyles = "";

  switch (variant) {
    case "primary":
      variantStyles = "bg-accent text-accent-contrast hover:bg-accent-hover rounded-full px-5 py-2 shadow-sm";
      break;
    case "ghost":
      variantStyles = "bg-transparent text-primary hover:bg-surface border border-transparent rounded-full px-5 py-2";
      break;
    case "secondary":
      variantStyles = "bg-surface text-primary border border-subtle hover:border-default rounded-full px-5 py-2 shadow-sm";
      break;
    case "icon":
      variantStyles = "p-2 rounded-full border border-subtle bg-base text-primary hover:bg-surface";
      break;
    default:
      variantStyles = "bg-accent text-accent-contrast hover:bg-accent-hover rounded-full px-5 py-2";
  }

  return (
    <button
      type={type}
      className={`${baseStyles} ${variantStyles} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
