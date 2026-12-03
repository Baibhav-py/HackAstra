import React from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { RegistrationButton } from "../shared/RegistrationButton";
import { Reveal } from "../shared/Reveal";
import { BrandMark } from "./BrandMark";
import { registrationConfig, surveyConfig } from "@/lib/site-config";

const facts = [
  { label: "Eligible classes", value: "06 — 12" },
  { label: "Age group", value: "12 — 18" },
  { label: "Format", value: "Solo / team" },
  { label: "Bootcamp", value: "Online / 1 day" },
];

export function HeroSection() {
  return (
          <section id="home" className="relative overflow-hidden bg-[#ffffff]">
      <div className="shell">
        <div className="hero-shell grid grid-cols-1 gap-8 pt-14 pb-8 lg:grid-cols-[minmax(420px,.85fr)_minmax(520px,1.15fr)] lg:gap-12 lg:pt-20">
          {/* Editorial headline */}
          <div className="relative z-10 pb-8 lg:pb-12">
            <Reveal>
              <div className="mb-9 flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="font-mono-tech text-[11px] tracking-[0.08em] text-[#52525b]">
                  A student technology festival
                </span>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#71717a]">
                  Edition 01 / 2026
                </span>
              </div>
            </Reveal>

            <h1 className="font-heading text-[#0a0a0b]">
              <Reveal>
                <span className="block text-[clamp(2.6rem,7vw,6.5rem)] leading-[0.97] tracking-[-0.075em]">
                  We don&apos;t just
                </span>
                <span className="block pl-[6%] text-[clamp(2.6rem,7vw,6.5rem)] leading-[0.97] tracking-[-0.075em] sm:pl-[10%]">
                  Imagine<span className="text-[#ff3033]">.</span>
                </span>
                <span className="block text-[clamp(2.6rem,7vw,6.5rem)] leading-[0.97] tracking-[-0.075em] text-[#52525b]">
                  We build<span className="text-[#ff3033]">.</span>
                </span>
              </Reveal>
            </h1>

            <Reveal delay={240}>
              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#e5e5e7] pt-6 sm:grid-cols-12 sm:gap-8">
                <div className="sm:col-span-5">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#71717a]">
                    HackAstra
                  </p>
                  <p className="mt-2 font-heading text-lg font-medium uppercase leading-tight tracking-tight text-[#0a0a0b]">
                    VibeCoding
                    <br />
                    Hackathon
                  </p>
                </div>
                <div className="sm:col-span-7">
                  <p className="max-w-xl text-base leading-relaxed text-[#52525b] md:text-lg">
                    An opportunity for young creators to explore technology, experiment with
                    ideas and turn imagination into something real.
                  </p>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-stretch">
                    <a
                      href="#about"
                      className="group inline-flex items-center justify-between gap-6 border border-[#dcdcdf] bg-transparent px-5 py-4 text-xs tracking-[0.06em] text-[#0a0a0b] transition-colors hover:bg-[#f2f2f3] hover:border-[#ff3033] rounded-[7px]"
                    >
                      Explore HACKASTRA
                      <ArrowDownRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                    <RegistrationButton label="REGISTER NOW" />
                    {surveyConfig.isOpen ? (
                      <a
                        href={surveyConfig.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center justify-between gap-6 border border-[#ff3033] bg-[#ff3033] px-5 py-4 text-xs tracking-[0.06em] text-white transition-colors hover:bg-[#e02a2d] rounded-[7px]"
                      >
                        {surveyConfig.label}
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>

                  <p className="mt-4 font-mono-tech text-[10px] leading-relaxed tracking-[0.06em] text-[#52525b]">
                    {registrationConfig.note}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Orbital identity panel */}
          <Reveal delay={160} className="relative min-h-[420px] lg:min-h-[520px] flex items-center justify-center">
            <div className="orbital-object relative w-full max-w-[560px] aspect-square" style={{ transform: "rotate(-24deg)" }}>
              <div className="celestial-core absolute inset-[19%] rounded-full border border-[#3f3f46]" />
              <div className="orbit orbit-one absolute inset-[31%_0] rounded-full border-2 border-[#00000055]" />
              <div className="orbit orbit-two absolute inset-[28%_-5%] rounded-full border border-[#0000002d]" />
              <div className="orbit-front absolute inset-[31%_0] rounded-full border-transparent border-b-[#00000099] border-l-[#00000055]" style={{ boxShadow: "0 8px 10px -10px #fff" }} />
              <div className="satellite-track absolute inset-[9%] rounded-full border border-dashed border-[#00000018] animate-[orbit_40s_linear_infinite]">
                <span className="absolute top-[11%] left-[14%] w-2 h-2 rounded-full bg-[#ff3033]" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center" style={{ transform: "rotate(24deg)" }}>
                <BrandMark variant="monogram" className="max-w-[60%] opacity-90" />
              </div>
              <span className="orbit-label absolute top-[7%] right-[5%] font-mono-tech text-[10px] tracking-[0.17em] text-[#71717a]">HACKASTRA</span>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Launch panel */}
      <div className="shell pb-8">
                    <div className="launch-panel flex flex-col gap-6 rounded-[12px] border border-[#e0e0e2] bg-[#f7f7f8] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="launch-copy">
            <p className="font-heading text-xl text-[#0a0a0b] sm:text-2xl">Registration opens soon</p>
            <p className="launch-date mt-1 font-mono-tech text-[12px] text-[#52525b]">Official details announced soon</p>
          </div>
          <div className="flex items-center gap-3">
            <RegistrationButton label="REGISTER" />
          </div>
        </div>
      </div>


      {/* Fact strip */}
      <div className="border-y border-[#e5e5e7]">
        <div className="shell grid grid-cols-2 divide-x divide-[#e5e5e7] lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="px-4 py-5 sm:px-6">
              <span className="block text-[11px] text-[#71717a]">
                {fact.label}
              </span>
              <span className="mt-2 block font-heading text-base font-medium uppercase tracking-tight text-[#0a0a0b] sm:text-lg">
                {fact.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Ticker */}
      <div className="overflow-hidden bg-[#ffffff] py-3 text-[#0a0a0b] border-y border-[#e5e5e7]">
        <div className="marquee-track flex w-max items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
              {Array.from({ length: 4 }).map((_, index) => (
                <span
                  key={index}
                  className="flex items-center gap-6 whitespace-nowrap px-6 text-[10px] tracking-[0.08em]"
                >
                  <span className="text-[#52525b]">✳</span>
                  Imagine. Build. Repeat.
                  <span className="text-[#71717a]">HACKASTRA / EDITION 01</span>
                  <span className="text-[#52525b]">✳</span>
                  Solo or team
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
