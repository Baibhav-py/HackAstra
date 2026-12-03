"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { Reveal } from "../shared/Reveal";

const faqs = [
  { q: "What is HACKASTRA?", a: "HACKASTRA is the public brand of HackAstra: VibeCoding Hackathon, a student hackathon where curious minds come together to experiment, collaborate and build working projects." },
  { q: "Who can participate?", a: "Students studying in Classes 6, 7, 8, 9, 10, 11 and 12, aged 12 to 18 years, can participate. You can take part solo or as part of a team." },
  { q: "Which classes are eligible?", a: "Students studying in Classes 6, 7, 8, 9, 10, 11 and 12 are eligible." },
  { q: "What is the age group?", a: "The target age group for participants is 12 to 18 years." },
  { q: "Can I participate solo?", a: "Yes. Solo participation is allowed." },
  { q: "How many members can be in a team?", a: "A team can contain 2 to 4 members." },
  { q: "Is prior coding experience necessary?", a: "Prior coding experience is not required. HACKASTRA is designed for students who are curious and ready to explore, experiment and learn by building." },
  { q: "Is guardian consent required?", a: "Yes. Parental or guardian consent is required for underage participants." },
  { q: "What is VibeCoding?", a: "VibeCoding is an approach to building with technology that combines creative problem-solving, AI-assisted development, rapid prototyping, experimentation and collaboration. It is about exploring ideas and turning concepts into working creations." },
  { q: "What is the Bootcamp?", a: "The HACKASTRA Bootcamp is a learning component designed to help registered hackathon participants strengthen their skills, explore tools and prepare for the hackathon. It is delivered online in a one-day format, with separate per-member enrolment." },
  { q: "Is the Bootcamp online?", a: "Yes. The Bootcamp is delivered online in a one-day format." },
  { q: "How can I volunteer?", a: "Visit the Volunteer section to learn about joining the crew. Volunteer registration is a separate process, and applications are not open yet. Official details will be announced soon." },
  { q: "When will registrations open?", a: "Official details will be announced soon." },
  { q: "Where will the event take place?", a: "Official details will be announced soon." },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad bg-[#ffffff]">
      <div className="shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e5e5e7] pt-4 text-[11px] tracking-[0.06em] text-[#52525b]">
                <span className="text-[#0a0a0b]">Questions</span>
                <span>14 answers</span>
              </div>
              <h2 className="mt-6 font-heading text-[clamp(3rem,7vw,6rem)] leading-[0.85] tracking-[-0.02em] text-[#0a0a0b]">
                FAQ<span className="text-[#ff3033]">.</span>
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#52525b]">
                The essentials on eligibility, teams, VibeCoding and the Bootcamp. Anything still
                unconfirmed will be announced officially.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={100}>
              <div className="border-t border-[#e5e5e7]">
                {faqs.map((faq, index) => {
                  const isOpen = openIndex === index;
                  const panelId = `faq-panel-${index}`;
                  const buttonId = `faq-button-${index}`;

                  return (
                    <div key={faq.q} className="border-b border-[#e5e5e7]">
                      <h3>
                        <button
                          type="button"
                          id={buttonId}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenIndex(isOpen ? null : index)}
                          className="group flex w-full items-start justify-between gap-5 py-5 text-left transition-colors hover:text-[#0a0a0b]"
                        >
                          <span className="flex items-start gap-4">
                            <span className="mt-1 shrink-0 font-mono-tech text-[10px] tracking-[0.12em] text-[#52525b]">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="font-heading text-sm font-medium leading-snug sm:text-base text-[#0a0a0b]">
                              {faq.q}
                            </span>
                          </span>
                          <span
                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-current transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                            aria-hidden="true"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      </h3>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                      >
                        <div className="overflow-hidden">
                          <p className="max-w-2xl pb-6 pl-8 pr-8 text-sm leading-relaxed text-[#52525b] sm:text-base">
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
