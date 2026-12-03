import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HowItWorksSection } from "@/components/portal/HowItWorksSection";

const guideSteps = [
  {
    title: "Choose a real problem",
    description: "Start with a problem you understand. Keep the scope small enough to finish.",
  },
  {
    title: "Define the MVP",
    description: "List the few features that prove your idea works. Everything else is optional.",
  },
  {
    title: "Build in small steps",
    description: "Get a basic version working first, then improve it. Test each change.",
  },
  {
    title: "Use tools wisely",
    description: "AI-assisted tools can speed up work, but understand what the code does.",
  },
  {
    title: "Prepare the demo",
    description: "Make sure the project runs reliably and explain what it does clearly.",
  },
];

export const metadata = {
  title: "Builder Guide — HACKASTRA",
};

export default function BuilderGuidePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#ffffff] text-[#0a0a0b] antialiased">
      <section className="section-pad bg-[#ffffff]">
        <div className="shell">
          <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#52525b]">BUILDER GUIDE</p>
          <h1 className="mt-4 font-heading text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[0.95] tracking-tight text-[#0a0a0b]">
            Get ready to build.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#52525b] md:text-lg">
            A practical path from idea to working prototype. These are preparation recommendations, not official competition rules.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {guideSteps.map((step, index) => (
              <div key={step.title} className="rounded-[10px] border border-[#e5e5e7] bg-[#f7f7f8] p-5">
                <span className="font-mono-tech text-[11px] text-[#71717a]">0{index + 1}</span>
                <h2 className="mt-2 font-heading text-lg text-[#0a0a0b]">{step.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#52525b]">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-[12px] border border-[#e5e5e7] bg-[#f7f7f8] p-6">
            <h2 className="font-heading text-lg text-[#0a0a0b]">Need tools or ideas?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#52525b]">
              The Resource Hub collects learning materials, project ideas, and submission checklists to help you plan and build.
            </p>
            <Link
              href="/resources"
              className="mt-4 inline-flex items-center gap-2 border border-[#ff3033] bg-[#ff3033] px-5 py-3 text-xs tracking-[0.08em] text-white transition-colors hover:bg-[#e02a2d] rounded-[7px]"
            >
              Open Resource Hub
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <HowItWorksSection />
    </div>
  );
}
