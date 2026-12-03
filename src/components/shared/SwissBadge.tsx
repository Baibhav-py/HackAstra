import React from "react";

interface SwissBadgeProps {
  children: React.ReactNode;
  variant?: "default" | "crimson" | "charcoal" | "outline-crimson";
  className?: string;
}

export function SwissBadge({
  children,
  variant = "default",
  className = "",
}: SwissBadgeProps) {
  const variantStyles = {
    default: "bg-[#FFFFFF] text-[#0a0a0b] border border-[#e5e5e7]",
    crimson: "bg-[#EF2B2D] text-[#FFFFFF] border border-[#EF2B2D]",
    charcoal: "bg-[#e5e5e7] text-[#0a0a0b] border border-[#e5e5e7]",
    "outline-crimson": "bg-transparent text-[#EF2B2D] border border-[#EF2B2D]",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 text-xs font-mono font-medium uppercase tracking-wider ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
