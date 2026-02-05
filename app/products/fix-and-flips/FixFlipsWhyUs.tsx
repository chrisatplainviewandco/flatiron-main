import Image from "next/image";
import { Check } from "lucide-react";

export default function FixFlipsWhyUs() {
  const benefits = [
    {
      title: "No Middlemen:",
      description: "You speak directly to the decision-makers.",
    },
    {
      title: "Common Sense Underwriting:",
      description: "We look at the asset's value, not just your tax returns.",
    },
    {
      title: "Reliability:",
      description:
        "When we issue a term sheet, we close. No last-minute re-trading.",
    },
  ];

  return (
    <section className="w-full py-24">
      <div className="max-w-container-max mx-auto px-20">
        <div className="grid grid-cols-2 gap-16 items-center">
          {/* Left Column - Text */}
          <div>
            {/* Blue accent bar */}
            <div className="w-12 h-1 bg-primary-blue mb-4" />

            {/* Eyebrow */}
            <p className="text-xs font-semibold uppercase tracking-wide text-black mb-4">
              Why Us
            </p>

            {/* Headline */}
            <h2 className="text-[40px] font-medium text-black leading-[1.2] tracking-[-0.02em] mb-6">
              We move at the{" "}
              <span className="text-[#06f]">speed of the market.</span>
            </h2>

            {/* Body */}
            <p className="text-base text-[#3D3D47] leading-relaxed mb-8">
              When you find the perfect property, you don't have 30 days to wait
              for a bank committee. Flatiron Realty Capital is a direct lender.
              That means we hold the checkbook, we make the decisions, and we
              wire the funds.
            </p>

            {/* Checklist */}
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-black mt-0.5 shrink-0" />
                  <p className="text-base text-[#3D3D47] leading-normal tracking-[-0.02em]">
                    {benefit.title} {benefit.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column - Image */}
          <div className="relative w-full aspect-4/3 rounded-xl overflow-hidden shadow-md">
            <Image
              src="/images/fix-flips-construction.jpg"
              alt="House under construction"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
