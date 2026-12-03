import React from "react";

export function VibeCodingSection() {
  return (
    <section id="vibecoding" className="section-pad bg-[#ffffff]">
      <div className="shell">
        <div className="section-heading">
          <div>
            <h2 className="font-heading text-[#0a0a0b]">Build with a vibe.</h2>
          </div>
          <p>
            Experiment with AI-assisted coding and turn ideas into working projects during
            the hackathon.
          </p>
        </div>

        <div className="idea-board grid grid-cols-1 gap-8 rounded-[12px] border border-[#e0e0e2] bg-[#f7f7f8] p-8 lg:grid-cols-2">
          <div className="idea-copy">
            <h3 className="font-heading text-3xl text-[#0a0a0b] mb-4">Imagine. Build. Repeat.</h3>
            <p className="text-[#52525b] max-w-md">
              VibeCoding is about exploring technology, experimenting with ideas and
              turning imagination into something real — solo or in a team.
            </p>
          </div>
          <div className="idea-tags flex flex-wrap gap-3 content-center justify-center">
            {["prompt", "prototype", "ship", "iterate", "demo"].map((tag, i) => (
              <span
                key={tag}
                className={`px-4 py-3 border border-[#dcdcdf] rounded-[8px] font-heading text-lg text-[#3f3f46] bg-[#f2f2f3] transition-transform hover:-translate-y-1 ${i === 2 ? "bg-[#ff3033] text-white border-[#ff3033]" : ""}`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
