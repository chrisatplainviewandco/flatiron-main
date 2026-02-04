"use client";

import AccentPill from "./AccentPill";

export default function CEOQuoteSection() {
  return (
    <section className="bg-[#fbfbfc] w-full py-20">
      <div className="max-w-360 mx-auto px-20">
        <div className="grid grid-cols-2 gap-16 items-center">
          {/* Left - CEO Photo */}
          <div>
            <img
              src="/images/ceo-robert-talas.png"
              alt="Robert J. Talas, Co-founder & CEO"
              className="w-full rounded-2xl object-cover"
            />
          </div>

          {/* Right - Quote Content */}
          <div>
            <div className="mb-10">
              <AccentPill />
            </div>

            <p className="text-xs font-semibold uppercase text-black tracking-wide mb-8">
              FROM OUR FOUNDER
            </p>

            <blockquote className="text-[32px] font-medium leading-[1.2] tracking-[-0.02em] mb-8">
              "Our mission has always been simple: give investors and builders
              the <span className="text-[#0066FF]">speed and certainty</span>{" "}
              they need to capitalize on every opportunity. When you move fast,
              you win more.{" "}
              <span className="text-[#0066FF]">We make fast possible</span>."
            </blockquote>

            <div>
              <p className="text-lg tracking-[-0.02em] text-black">
                Robert J. Talas
              </p>
              <p className="text-xs text-[#707070]">Co-founder & CEO</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
