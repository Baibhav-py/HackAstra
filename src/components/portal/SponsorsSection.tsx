import React from "react";
import Image from "next/image";

export function SponsorsSection() {
  return (
    <section id="sponsors" className="section-pad bg-[#ffffff]">
      <div className="shell">
        <div className="section-heading">
          <div>
            <h2 className="font-heading text-[#0a0a0b]">Sponsors & partners.</h2>
          </div>
          <p>Partners and sponsors will be announced here.</p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          <a href="https://www.projectathena.site/" target="_blank" rel="noopener noreferrer" className="flex h-32 w-32 flex-col items-center justify-center gap-1 rounded-xl border border-[#e0e0e2] bg-[#f7f7f8] px-2 text-center transition hover:border-[#ff3033]">
            <Image src="/brand/Athena_logo.jpeg" alt="Athena Summit" width={128} height={128} className="h-16 w-auto object-contain" />
            <span className="font-mono-tech text-[9px] tracking-[0.12em] text-[#52525b]">COMMUNITY & OUTREACH PARTNER</span>
          </a>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex h-32 w-32 items-center justify-center rounded-xl border border-[#e0e0e2] bg-[#f7f7f8]">
              <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#71717a]">SLOT</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
