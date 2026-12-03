import React from "react";

interface SwissCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export function SwissCard({
  children,
  className = "",
  hoverEffect = false,
}: SwissCardProps) {
  return (
    <div
      className={`border border-[#e5e5e7] bg-[#FFFFFF] p-6 md:p-8 transition-colors ${
        hoverEffect ? "hover:border-[#EF2B2D]" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
