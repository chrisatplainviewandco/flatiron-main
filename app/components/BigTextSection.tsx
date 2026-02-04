/**
 * Feature section with prominent headline + supporting body text
 * - Two-column layout (left: headline, right: body)
 * - Used to introduce key value propositions
 * - Headline includes blue accent text for emphasis
 */
export default function BigTextSection() {
  return (
    <section className="w-full py-20">
      <div className="max-w-360 mx-auto px-20">
        <div className="grid grid-cols-2 gap-12 items-start">
          {/* Left Column - Headline: Large, bold statement with blue accent */}
          <h2 className="text-[48px] font-medium leading-[1.2] tracking-[-0.02em] text-black">
            Flatiron is the{" "}
            <span className="text-[#0066FF]">
              fastest, most active private lender
            </span>{" "}
            to luxury homes in the country.
          </h2>

          {/* Right Column - Body Copy: Supporting narrative and context */}
          <p className="text-lg leading-[1.5] tracking-[-0.02em] text-[#707070]">
            Traditional lenders and banks are slow and inefficient. Flatiron was
            built for serious operators and investors who need access to capital
            fast. With billions deployed at light speed, we deliver when timing
            matters the most by removing the red tape from securing funding with
            over 1,800 mortgage bankers and mortgage brokers actively transacting
            with us.
          </p>
        </div>
      </div>
    </section>
  );
}
