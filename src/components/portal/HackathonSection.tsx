import React from "react";
import { Reveal } from "../shared/Reveal";

const actions = ["Explore ideas", "Experiment", "Solve problems", "Create projects"];

export function HackathonSection() {
  return (
    <section id="hackathon" className="section-pad bg-[#ffffff]">
      <div className="shell">
        <div className="section-heading">
          <div>
            <h2 className="font-heading text-[#0a0a0b]">Your ideas.<br />Your creation.<br />Your hackathon.</h2>
          </div>
          <p>
            HackAstra: VibeCoding Hackathon encourages students to learn by building. Explore
            ideas, experiment with technology, solve problems and create projects.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <ul className="grid grid-cols-1 border-t border-[#e5e5e7] sm:grid-cols-2">
                {actions.map((action, index) => (
                  <li
                    key={action}
                    className="flex items-center justify-between gap-4 border-b border-[#e5e5e7] py-4 pr-4 sm:odd:border-r sm:odd:pr-6 sm:even:pl-6"
                  >
                    <span className="font-heading text-sm font-medium text-[#0a0a0b]">
                      {action}
                    </span>
                    <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#52525b]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={220} className="lg:col-span-5">
            <div className="relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-[10px] border border-[#e0e0e2] bg-[#f7f7f8] p-6 sm:p-8">
              <div className="flex items-start justify-between text-[9px] tracking-[0.08em] text-[#52525b]">
                <span>Open brief</span>
                <span>Build / 02</span>
              </div>

              <div className="relative mt-6">
                <p className="font-heading text-5xl leading-[0.95] tracking-tight text-[#0a0a0b] sm:text-6xl">
                  BUILD
                  <br />
                  SOMETHING
                  <br />
                  REAL.
                </p>
              </div>

              <div className="relative mt-10 space-y-3 border-t border-[#e5e5e7] pt-4 text-[10px] tracking-[0.06em] text-[#52525b]">
                <div className="flex items-center justify-between gap-4">
                  <span>Entry</span>
                  <span className="font-medium text-[#0a0a0b]">Solo or team</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span>Team size</span>
                  <span className="font-medium text-[#0a0a0b]">2 — 4 members</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span>Event details</span>
                  <span className="font-medium text-[#0a0a0b]">Announced soon</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
