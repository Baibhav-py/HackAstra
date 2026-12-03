import React from "react";

const steps = [
  { n: "01", title: "Form a team", desc: "Solo or up to 4 teammates." },
  { n: "02", title: "Register", desc: "Sign up when registration opens." },
  { n: "03", title: "Build", desc: "Build your project during the event." },
  { n: "04", title: "Submit", desc: "Submit on Devpost with a demo video." },
  { n: "05", title: "Judging", desc: "Projects judged on the rubric." },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="section-pad bg-[#ffffff]">
      <div className="shell">
        <div className="section-heading">
          <div>
            <h2 className="font-heading text-[#0a0a0b]">Five steps.</h2>
          </div>
          <p>From registration to judging — a simple path.</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
          {steps.map((s) => (
            <div key={s.n} className="rounded-[10px] border border-[#e0e0e2] bg-[#f7f7f8] p-5">
              <span className="font-mono-tech text-[11px] text-[#71717a]">{s.n}</span>
              <h3 className="font-heading text-lg text-[#0a0a0b] mt-2 mb-1">{s.title}</h3>
              <p className="text-[13px] text-[#52525b]">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
