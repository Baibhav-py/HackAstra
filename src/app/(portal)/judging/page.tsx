import React from "react";

const rubric = [
  { criterion: "Innovation & Originality", max: 20 },
  { criterion: "Problem Identification & Relevance", max: 15 },
  { criterion: "Technical Implementation", max: 20 },
  { criterion: "Functionality & Working Prototype", max: 20 },
  { criterion: "User Experience & Design", max: 10 },
  { criterion: "Presentation & Demonstration", max: 10 },
  { criterion: "Practical Impact & Potential", max: 5 },
];

export const metadata = {
  title: "Judging — HACKASTRA",
};

export default function JudgingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#ffffff] text-[#0a0a0b] antialiased">
      <section className="section-pad bg-[#ffffff]">
        <div className="shell">
          <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#52525b]">JUDGING</p>
          <h1 className="mt-4 font-heading text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[0.95] tracking-tight text-[#0a0a0b]">
            How projects are judged.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#52525b] md:text-lg">
            The evaluation rubric below is a proposed framework and may change before the official rules are published. All scores are out of 100.
          </p>

          <div className="mt-10 overflow-hidden rounded-[12px] border border-[#e5e5e7] bg-[#f7f7f8]">
            <table className="w-full text-left">
              <thead className="border-b border-[#e5e5e7] bg-[#f2f2f3]">
                <tr>
                  <th className="px-5 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-[#52525b]">
                    Criterion
                  </th>
                  <th className="px-5 py-3 text-right text-[11px] font-medium uppercase tracking-[0.12em] text-[#52525b]">
                    Max points
                  </th>
                </tr>
              </thead>
              <tbody>
                {rubric.map((row) => (
                  <tr key={row.criterion} className="border-b border-[#e5e5e7] last:border-b-0">
                    <td className="px-5 py-3 text-sm text-[#0a0a0b]">{row.criterion}</td>
                    <td className="px-5 py-3 text-right font-mono-tech text-sm text-[#0a0a0b]">{row.max}</td>
                  </tr>
                ))}
                <tr className="bg-[#f2f2f3]">
                  <td className="px-5 py-3 text-sm font-medium text-[#0a0a0b]">Total</td>
                  <td className="px-5 py-3 text-right font-mono-tech text-sm font-medium text-[#0a0a0b]">100</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[12px] border border-[#e5e5e7] bg-[#f7f7f8] p-6">
              <h2 className="font-heading text-lg text-[#0a0a0b]">Scoring rules</h2>
              <ul className="mt-3 space-y-2 text-sm text-[#52525b]">
                <li>Each judge scores independently.</li>
                <li>Each criterion has a defined maximum score.</li>
                <li>The per-judge total is calculated automatically out of 100.</li>
                <li>Scores cannot exceed criterion limits.</li>
                <li>All mandatory criterion scores are required before submission.</li>
                <li>Written comments and feedback are allowed.</li>
                <li>Submitted scores are preserved; corrections require an audit trail.</li>
              </ul>
            </div>

            <div className="rounded-[12px] border border-[#e5e5e7] bg-[#f7f7f8] p-6">
              <h2 className="font-heading text-lg text-[#0a0a0b]">Tie-breaking (proposed)</h2>
              <ol className="mt-3 space-y-2 text-sm text-[#52525b]">
                <li>1. Higher Functionality &amp; Working Prototype score.</li>
                <li>2. Higher Technical Implementation score.</li>
                <li>3. Higher Innovation &amp; Originality score.</li>
                <li>4. Final decision by an authorized judging panel.</li>
              </ol>
              <p className="mt-3 text-[11px] text-[#71717a]">
                This hierarchy is proposed and requires organizer approval.
              </p>
            </div>
          </div>

          <p className="mt-8 max-w-3xl text-[11px] leading-relaxed text-[#71717a]">
            Fairness note: solo and team participants are evaluated on the same criteria. Using AI-assisted coding tools is not penalized; judges assess understanding and the ability to explain the project.
          </p>
        </div>
      </section>
    </div>
  );
}
