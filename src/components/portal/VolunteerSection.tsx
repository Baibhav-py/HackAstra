import React from "react";
import { volunteerConfig } from "@/lib/site-config";

export function VolunteerSection() {
  return (
    <section id="volunteer" className="section-pad bg-[#ffffff]">
      <div className="shell">
        <div className="section-heading">
          <div>
            <h2 className="font-heading text-[#0a0a0b]">Join the crew.</h2>
          </div>
          <p>Help run HACKASTRA — mentoring, judging support, and operations.</p>
        </div>

        <div className="rounded-[12px] border border-[#e0e0e2] bg-[#f7f7f8] p-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <p className="text-[11px] text-[#52525b] mb-1">Crew</p>
              <p className="text-[#52525b]">
                Volunteer registration is separate from participant registration.
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#52525b] mb-1">Status</p>
              <p className="text-[#52525b]">{volunteerConfig.note}</p>
            </div>
          </div>
          <div className="mt-8">
            <a
              href={volunteerConfig.isOpen ? volunteerConfig.href : undefined}
              aria-disabled={!volunteerConfig.isOpen}
              className="inline-flex items-center gap-2 border border-[#dcdcdf] bg-transparent px-5 py-3 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#0a0a0b] rounded-[7px] opacity-60 cursor-not-allowed"
            >
              {volunteerConfig.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
