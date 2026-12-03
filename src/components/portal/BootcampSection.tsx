import React from "react";
import { RegistrationButton } from "../shared/RegistrationButton";
import { bootcampConfig } from "@/lib/site-config";

export function BootcampSection() {
  return (
    <section id="bootcamp" className="section-pad bg-[#ffffff]">
      <div className="shell">
        <div className="section-heading">
          <div>
            <h2 className="font-heading text-[#0a0a0b]">Coding bootcamp.</h2>
          </div>
          <p>A short online bootcamp to help participants get started. Details announced soon.</p>
        </div>

        <div className="rounded-[12px] border border-[#e0e0e2] bg-[#f7f7f8] p-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <p className="text-[11px] text-[#52525b] mb-1">Format</p>
              <p className="font-heading text-xl text-[#0a0a0b]">Online / 1 day</p>
            </div>
            <div>
              <p className="text-[11px] text-[#52525b] mb-1">Audience</p>
              <p className="font-heading text-xl text-[#0a0a0b]">Classes 6–12</p>
            </div>
            <div>
              <p className="text-[11px] text-[#52525b] mb-1">Status</p>
              <p className="font-heading text-xl text-[#ff3033]">Coming soon</p>
            </div>
          </div>
          <div className="mt-8">
            <RegistrationButton label="REGISTER FOR BOOTCAMP" />
            <p className="mt-3 font-mono-tech text-[10px] text-[#52525b]">{bootcampConfig.closedLabel}. Enrolment details announced soon.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
