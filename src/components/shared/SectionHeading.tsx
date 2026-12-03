import React from "react";

interface SectionHeadingProps {
  index: string;
  tag: string;
  title: string;
  subtitle?: string;
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Shared editorial section masthead: numbered micro-label, rule, oversized
 * display headline and optional standfirst.
 */
export function SectionHeading({
  index,
  tag,
  title,
  subtitle,
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const dark = tone === "dark";

  return (
    <div className={`mb-12 md:mb-16 ${className}`}>
      <div
        className={`flex flex-wrap items-center justify-between gap-2 border-t pt-4 font-mono text-[11px] uppercase tracking-[0.18em] ${
          dark ? "border-white/25 text-white/60" : "border-[#d4d4d8] text-[#52525b]"
        }`}
      >
        <span className={`font-semibold ${dark ? "text-[#ff3033]" : "text-[#ff3033]"}`}>
          {index} / {tag}
        </span>
        <span className="hidden sm:inline">HACKASTRA — ED.01</span>
      </div>

      <h2
        className={`mt-6 whitespace-pre-line font-tan text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[0.95] tracking-tight ${
          dark ? "text-white" : "text-[#0a0a0b]"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-6 max-w-2xl text-base leading-relaxed md:text-lg ${
            dark ? "text-white/70" : "text-[#52525b]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
