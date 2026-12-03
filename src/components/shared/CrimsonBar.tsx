import React from "react";

interface CrimsonBarProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function CrimsonBar({
  children,
  className = "",
  size = "md",
}: CrimsonBarProps) {
  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs font-mono tracking-widest",
    md: "px-4 py-1.5 text-sm font-mono tracking-wider font-bold",
    lg: "px-6 py-2.5 text-base md:text-lg font-mono tracking-widest font-bold",
  };

  return (
    <div
      className={`inline-block bg-[#EF2B2D] text-white uppercase select-none ${sizeClasses[size]} ${className}`}
    >
      {children}
    </div>
  );
}
