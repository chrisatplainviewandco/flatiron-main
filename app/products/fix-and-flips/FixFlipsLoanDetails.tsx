import Image from "next/image";

export default function FixFlipsLoanDetails() {
  const loanStats = [
    {
      label: "LOAN SIZE",
      value: "$100k–$3M+",
      subtext: "12 month-to 30 year fixed rates",
    },
    {
      label: "LEVERAGE (LTV)",
      value: "Up to 85% purchase",
    },
    {
      label: "REHAB COSTS",
      value: "100% funded",
    },
    {
      label: "FLEXIBLE TERMS",
      value: "12-24 months",
    },
  ];

  const idealFor = [
    "Fix & Flip Projects",
    "Urban Infill Development",
    "Bridge-to-Perm Strategies",
    "Auction Purchases",
  ];

  return (
    <section className="w-full py-24">
      <div className="max-w-container-max mx-auto px-20">
        {/* Content Grid - Stats/Header and Image */}
        <div className="grid grid-cols-2 gap-16 items-end">
          {/* Left Column - Header + Loan Stats */}
          <div>
            {/* Header Section - constrained to left column */}
            <div className="mb-12">
              {/* Blue accent bar */}
              <div className="w-12 h-1 bg-primary-blue mb-4" />

              {/* Eyebrow */}
              <p className="text-xs font-semibold uppercase tracking-wide text-black mb-4">
                By The Numbers
              </p>

              {/* Headline */}
              <h2 className="text-[40px] font-medium text-black leading-[1.2] tracking-[-0.02em]">
                Simply qualify and{" "}
                <span className="text-primary-blue">
                  get moving immediately.
                </span>
              </h2>
            </div>

            {/* Loan Stats */}
            <div className="space-y-6">
              {loanStats.map((stat, index) => (
                <div
                  key={index}
                  className="border-l-4 border-primary-blue pl-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary-blue mb-1">
                    {stat.label}
                  </p>
                  <p className="text-[32px] font-medium text-black leading-tight">
                    {stat.value}
                  </p>
                  {stat.subtext && (
                    <p className="text-sm text-neutral-gray-600 mt-1">
                      {stat.subtext}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative aspect-4/3 h-[411] rounded-xl overflow-hidden shadow-md ml-auto">
            <Image
              src="/images/property-1.jpg"
              alt="Luxury estate property"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Ideal For - Centered Full Width */}
        <div className="mt-8 text-center">
          <p className="text-lg font-normal text-black leading-[1.5] tracking-[-0.02em] mb-4">
            Ideal for
          </p>
          <div className="flex justify-center gap-30 mt-6">
            {idealFor.map((item, index) => (
              <p
                key={index}
                className="text-lg font-normal text-black leading-[1.5] tracking-[-0.02em]"
              >
                {item}
              </p>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <button className="mt-8 px-6 py-3 border border-black text-sm font-semibold uppercase tracking-wide rounded-full hover:bg-black hover:text-white transition-colors">
          Check Rate Sheet
        </button>
      </div>
    </section>
  );
}
