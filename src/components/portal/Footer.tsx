import React from "react";
import { BrandMark } from "./BrandMark";
import { navLinks, registrationConfig, siteConfig } from "@/lib/site-config";

const secondaryLinks = [
  { label: "VibeCoding", href: "#vibecoding" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Eligibility", href: "#eligibility" },
  { label: "Builder guide", href: "/builder-guide" },
  { label: "Judging", href: "/judging" },
  { label: "Partner", href: "/partner" },
  { label: "Resources", href: "/resources" },
];

export function Footer() {
  return (
    <footer className="bg-[#ffffff] text-[#0a0a0b] border-t border-[#e5e5e7]">
      <div className="shell px-6 sm:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-[#e5e5e7] pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <a href="#home" aria-label="HACKASTRA — back to top">
              <BrandMark variant="bracket" size="lg" />
            </a>

            <p className="mt-8 font-heading text-lg font-medium uppercase leading-tight tracking-tight sm:text-xl text-[#0a0a0b]">
              {siteConfig.formalName}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#52525b]">
              {siteConfig.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-2 text-[9px] tracking-[0.06em] text-[#52525b]">
              <span className="text-[#ff3033]">{registrationConfig.closedLabel}</span>
              <span className="text-[#71717a]">/</span>
              <span>Official details announced soon</span>
            </div>

            <p className="mt-8 max-w-md font-heading text-4xl leading-[0.95] tracking-tight text-[#0a0a0b] sm:text-5xl">
              We don&apos;t just imagine.
              <br />
              <span className="text-[#ff3033]">We build.</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-5">
            <nav aria-label="Footer">
              <h2 className="text-[11px] font-medium text-[#0a0a0b]">
                Navigate
              </h2>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[11px] text-[#52525b] transition-colors hover:text-[#ff3033]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-[11px] font-medium text-[#0a0a0b]">
                More
              </h2>
              <ul className="mt-4 space-y-2.5">
                {secondaryLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[11px] text-[#52525b] transition-colors hover:text-[#ff3033]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <a
                href="/contact"
                className="mt-8 inline-block text-[11px] font-medium text-[#0a0a0b] transition-colors hover:text-[#ff3033]"
              >
                Contact
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-[9px] tracking-[0.06em] text-[#52525b] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center gap-3">
            <span>Edition 01</span>
            <span className="text-[#71717a]">/</span>
            <span>Built for young creators</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
