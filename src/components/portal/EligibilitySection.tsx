import React from "react";

export function EligibilitySection() {
  return (
    <section id="eligibility" className="section-pad bg-[#ffffff]">
      <div className="shell">
        <div className="section-heading">
          <div>
            <h2 className="font-heading text-[#0a0a0b]">Who can join.</h2>
          </div>
          <p>Open to students in Classes 6–12, ages 12–18. Solo or teams of 2–4.</p>
        </div>

        <div className="split-layout grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-[10px] border border-[#e0e0e2] bg-[#f7f7f8] p-6">
              <h3 className="font-heading text-2xl text-[#ff3033] mb-2">06 — 12</h3>
              <p className="text-[#52525b]">Students in middle and high school.</p>
            </div>
            <div className="rounded-[10px] border border-[#e0e0e2] bg-[#f7f7f8] p-6">
              <h3 className="font-heading text-2xl text-[#ff3033] mb-2">12 — 18</h3>
              <p className="text-[#52525b]">All participants must be within this age range.</p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-[10px] border border-[#e0e0e2] bg-[#f7f7f8] p-6">
              <h3 className="font-heading text-2xl text-[#0a0a0b] mb-2">Solo / Team</h3>
              <p className="text-[#52525b]">Join alone or with up to 3 teammates. All teammates in the same division.</p>
            </div>
            <div className="rounded-[10px] border border-[#e0e0e2] bg-[#f7f7f8] p-6">
              <h3 className="font-heading text-2xl text-[#0a0a0b] mb-2">Opens soon</h3>
              <p className="text-[#52525b]">Official details will be announced soon.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
