import React from "react";

export function CoreTeamSection() {
  return (
    <section id="team" className="section-pad bg-[#ffffff]">
      <div className="shell">
        <div className="section-heading">
          <div>
            <h2 className="font-heading text-[#0a0a0b]">Meet the team.</h2>
          </div>
          <p>Core team and organisers will be introduced here.</p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          <div className="rounded-[10px] border border-[#e0e0e2] bg-[#f7f7f8] p-4 text-center">
            <div className="mx-auto mb-3 h-16 w-16 rounded-full bg-[#f2f2f3] border border-[#e0e0e2]" />
            <p className="font-heading text-[12px] font-medium text-[#0a0a0b]">Baibhav Das</p>
            <p className="font-mono-tech text-[9px] tracking-[0.14em] text-[#52525b]">FOUNDER</p>
          </div>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="rounded-[10px] border border-[#e0e0e2] bg-[#f7f7f8] p-4 text-center">
              <div className="mx-auto mb-3 h-16 w-16 rounded-full bg-[#f2f2f3] border border-[#e0e0e2]" />
              <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[#52525b]">COMING SOON</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
