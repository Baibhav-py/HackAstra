import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Contact | HACKASTRA",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-[960px] px-6 py-24 sm:px-12">
        <h1 className="font-heading text-4xl font-semibold tracking-tight text-[#0a0a0b]">
          Contact
        </h1>
        <p className="mt-4 max-w-[640px] text-[16px] leading-relaxed text-[#52525b]">
          Reach the HACKASTRA team with questions, partnerships, or volunteer
          enquiries.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="rounded-[12px] border border-[#e5e5e7] bg-[#ffffff] p-6">
            <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#71717a]">
              EMAIL
            </p>
            <a
              href="mailto:baibhavdas14@gmail.com"
              className="mt-3 block text-[18px] font-medium text-[#0a0a0b] hover:text-[#ff3033]"
            >
              baibhavdas14@gmail.com
            </a>
          </div>

          <div className="rounded-[12px] border border-[#e5e5e7] bg-[#ffffff] p-6">
            <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#71717a]">
              PHONE
            </p>
            <a
              href="tel:9007592583"
              className="mt-3 block text-[18px] font-medium text-[#0a0a0b] hover:text-[#ff3033]"
            >
              9007592583
            </a>
          </div>
        </div>

        <div className="mt-10">
          <Link
            href="/"
            className="text-[14px] text-[#52525b] hover:text-[#ff3033]"
          >
            ← Back to home
          </Link>
        </div>
      </main>
  );
}