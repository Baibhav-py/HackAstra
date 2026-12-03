import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { registrationConfig } from "@/lib/site-config";

type Variant = "red" | "outline" | "black" | "white";

interface RegistrationButtonProps {
  label?: string;
  variant?: Variant;
  className?: string;
  fullWidth?: boolean;
}

const variantStyles: Record<Variant, string> = {
  red: "bg-[#ff3033] text-white border border-[#ff3033]",
  outline: "bg-transparent text-[#d4d4d8] border border-[#d4d4d8]",
  black: "bg-[#0a0a0b] text-white border border-[#0a0a0b]",
  white: "bg-white text-[#f5f5f5] border border-white",
};

/**
 * Single source of truth for every registration call to action.
 * When registration is closed it renders a genuinely disabled control and
 * never implies that sign-up is available.
 */
export function RegistrationButton({
  label = registrationConfig.label,
  variant = "red",
  className = "",
  fullWidth = false,
}: RegistrationButtonProps) {
  if (registrationConfig.isOpen) {
    return (
      <Link
        href={registrationConfig.href}
        className={`group inline-flex items-center justify-between gap-6 px-5 py-4 text-xs tracking-[0.06em] transition-colors hover:bg-[#ff3033] hover:text-white ${variantStyles[variant]} ${
          fullWidth ? "w-full" : ""
        } ${className}`}
      >
        <span>{label}</span>
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    );
  }

  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      title={registrationConfig.note}
      className={`inline-flex cursor-not-allowed items-center justify-between gap-4 px-5 py-4 text-xs tracking-[0.06em] opacity-70 ${variantStyles[variant]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
    >
      <span>{label}</span>
      <span className="border border-current px-1.5 py-0.5 text-[9px] tracking-[0.12em]">
        SOON
      </span>
    </button>
  );
}
