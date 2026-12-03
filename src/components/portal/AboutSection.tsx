import React from "react";

export function AboutSection() {
  return (
    <section id="about" className="section-pad bg-[#ffffff]">
      <div className="shell">
        <div className="section-heading">
          <div>
            <h2 className="font-heading text-[#0a0a0b]">A space to think.<br />A space to build.</h2>
          </div>
          <p>
            HACKASTRA is a student technology festival for young creators to explore
            technology, experiment with ideas and turn imagination into something real.
          </p>
        </div>

        <div className="idea-board grid grid-cols-1 gap-8 rounded-[12px] border border-[#e0e0e2] bg-[#f7f7f8] p-8 lg:grid-cols-[1.15fr_1fr]">
          <div className="idea-copy">
            <h3 className="font-heading text-3xl text-[#0a0a0b] mb-4">Build / Explore / Collaborate</h3>
            <p className="text-[#52525b] max-w-md">
              An opportunity for young creators to explore technology, experiment with
              ideas and turn imagination into something real. Solo or in teams of 2–4.
            </p>
          </div>
          <div className="idea-tags flex flex-wrap gap-3 content-center justify-center">
            {["an app", "a website", "a tool", "an experiment"].map((tag, i) => (
              <span
                key={tag}
                className={`px-4 py-3 border border-[#dcdcdf] rounded-[8px] font-heading text-lg text-[#3f3f46] bg-[#f2f2f3] transition-transform hover:-translate-y-1 ${i === 1 ? "bg-[#ff3033] text-white border-[#ff3033]" : ""}`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="quick-facts-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-0 mt-8 border-t border-[#e5e5e7]">
          {[
            { n: "06—12", l: "eligible classes" },
            { n: "12—18", l: "age group" },
            { n: "1—4", l: "builders per team" },
            { n: "Solo", l: "allowed" },
            { n: "1 day", l: "bootcamp" },
          ].map((f) => (
            <div key={f.l} className="flex flex-col gap-2 py-4 px-4 border-r border-[#e5e5e7] last:border-r-0">
              <span className="fact-number font-heading text-2xl text-[#0a0a0b]">{f.n}</span>
              <strong className="text-[12px] text-[#52525b] font-normal">{f.l}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
