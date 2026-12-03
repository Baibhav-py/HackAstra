import React from "react";
import { EligibilitySection } from "@/components/portal/EligibilitySection";

export const metadata = {
  title: "Rules — HACKASTRA",
};

export default function RulesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#ffffff] text-[#0a0a0b] antialiased">
      <section className="section-pad bg-[#ffffff]">
        <div className="shell">
          <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#52525b]">RULES &amp; SUBMISSIONS</p>
          <h1 className="mt-4 font-heading text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[0.95] tracking-tight text-[#0a0a0b]">
            Rules will be published before registration opens.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#52525b] md:text-lg">
            Official eligibility, submission and judging requirements will be announced with the registration details. Nothing below is final.
          </p>
        </div>
      </section>
      <EligibilitySection />
    </div>
  );
}
