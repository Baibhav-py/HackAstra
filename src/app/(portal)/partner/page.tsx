import React from "react";

export const metadata = {
  title: "Partner — HACKASTRA",
};

export default function PartnerPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#ffffff] text-[#0a0a0b] antialiased">
      <section className="section-pad bg-[#ffffff]">
        <div className="shell">
          <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#52525b]">PARTNER</p>
          <h1 className="mt-4 font-heading text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[0.95] tracking-tight text-[#0a0a0b]">
            Support HACKASTRA.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#52525b] md:text-lg">
            Partnership and sponsorship details will be announced soon. Contact details will be shared when available.
          </p>
        </div>
      </section>
    </div>
  );
}
