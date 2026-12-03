"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { RegistrationButton } from "../shared/RegistrationButton";
import { navLinks, registrationConfig } from "@/lib/site-config";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const resolveHref = (href: string) =>
    href.startsWith("#") && pathname !== "/" ? `/${href}` : href;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-[#fffffff0] backdrop-blur-[20px] border-b border-[#e5e5e7]">
      <div className="border-b border-[#e5e5e7] bg-[#ffffff] text-[#0a0a0b]">
        <div className="mx-auto flex h-8 max-w-[1280px] items-center justify-between gap-4 px-6 sm:px-12">
          <p className="text-[10px] tracking-[0.08em] text-[#52525b]">
            <span className="text-[#ff3033]">{registrationConfig.closedLabel}</span>
          </p>
          <p className="hidden text-[10px] tracking-[0.08em] text-[#52525b] sm:block">
            HackAstra: VibeCoding Hackathon
          </p>
        </div>
      </div>

      <div className="mx-auto flex h-[120px] max-w-[1280px] items-center justify-between gap-6 px-6 sm:px-12">
        <a href={resolveHref("#home")} aria-label="HACKASTRA — back to top" className="shrink-0 -ml-6 flex items-center gap-3 font-heading text-xl font-semibold tracking-tight text-[#0a0a0b]">
          <BrandMark variant="banner" size="lg" />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-4 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={resolveHref(link.href)}
              className="group relative whitespace-nowrap py-2 text-[13px] text-[#52525b] transition-colors hover:text-[#ff3033]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <RegistrationButton label="REGISTER" className="py-2.5 px-4 border border-[#ff3033] bg-[#ff3033] text-white rounded-[7px] font-medium" />
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            className="flex h-11 w-11 items-center justify-center border border-[#dcdcdf] bg-transparent text-[#0a0a0b] transition-colors hover:bg-[#f2f2f3] xl:hidden rounded-[6px]"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        hidden={!open}
        className="border-t border-[#e5e5e7] bg-[#f7f7f8] xl:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto max-w-[1280px] px-6 py-6">
          <ul className="border-t border-[#e5e5e7]">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-[#e5e5e7]">
                <a
                  href={resolveHref(link.href)}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between gap-4 py-4 text-[#0a0a0b]"
                >
                  <span className="font-heading text-2xl leading-none">
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 space-y-3">
            <RegistrationButton label="REGISTER" fullWidth />
            <p className="font-mono-tech text-[10px] leading-relaxed tracking-[0.08em] text-[#52525b]">
              {registrationConfig.note}
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
