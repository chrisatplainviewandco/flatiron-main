import AccentPill from "./AccentPill";

export default function GeographicCoverageSection() {
  return (
    <section className="w-full py-20 px-20 bg-white">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header - 2 Column */}
        <div className="mb-16">
          <div className="mb-6">
            <AccentPill />
          </div>
          <div className="grid grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-xs font-semibold uppercase text-black tracking-wide mb-8">
                OUR REACH
              </p>
              <h2 className="text-[48px] font-medium leading-[1.2] tracking-[-0.02em]">
                Nationwide{" "}
                <span className="text-[#0066FF]">reach.</span>
                <br />
                Local{" "}
                <span className="text-[#0066FF]">expertise.</span>
              </h2>
            </div>
            <p className="text-base text-[#707070] leading-relaxed pt-14">
              Real estate is local, but your access to capital shouldn&apos;t be
              limited by zip code. We combine the strength of a national balance
              sheet with deep, market-specific underwriting knowledge. Whether
              it&apos;s a fix-and-flip in Florida or a multi-family in Montana,
              we understand the asset and the area.
            </p>
          </div>
        </div>

        {/* USA Map */}
        <div className="w-full">
          <img
            src="/images/us-map-coverage.svg"
            alt="Geographic coverage map of the United States"
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
