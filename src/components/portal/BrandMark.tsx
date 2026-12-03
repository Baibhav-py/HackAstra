import React from "react";
import Image from "next/image";

interface BrandMarkProps {
  variant?: "bracket" | "monogram" | "banner";
  size?: "sm" | "md" | "lg";
  className?: string;
  showSubtitle?: boolean;
  tone?: "dark" | "light";
}

const sizeClass = {
  sm: "h-auto w-[108px]",
  md: "h-auto w-[150px]",
  lg: "h-auto w-[240px] sm:w-[300px]",
} as const;

const bannerSizeClass = {
  sm: "h-10 w-auto",
  md: "h-12 w-auto",
  lg: "h-12 w-auto",
} as const;

export function BrandMark({
  variant = "bracket",
  size = "md",
  className = "",
}: BrandMarkProps) {
  if (variant === "monogram") {
    return (
      <Image
        src="/brand/hackastra-monogram-transparent.png"
        alt="HACKASTRA monogram"
        width={1024}
        height={1024}
        className={`mx-auto h-auto w-full max-w-[280px] ${className}`}
        priority
      />
    );
  }

  if (variant === "banner") {
    return (
      <Image
        src="/brand/hackastra-red-banner-no-bg_small.png"
        alt="HACKASTRA"
        width={2000}
        height={448}
        className={`${bannerSizeClass[size]} ${className}`}
        priority
      />
    );
  }

  return (
    <Image
      src="/brand/hackastra-bracket-mark-transparent.png"
      alt="HACKASTRA"
      width={1024}
      height={1024}
      className={`${sizeClass[size]} ${className}`}
      priority
    />
  );
}
