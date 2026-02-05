/**
 * Stats section for Fix & Flips page
 * - Four-column grid layout with center-aligned content
 * - Large blue text values with supporting labels below
 * - Displays key lending metrics
 */
export default function FixFlipsStats() {
  const stats = [
    { value: "Same-day", label: "Commitments" },
    { value: "In-house", label: "Underwriting" },
    { value: "5-day", label: "Closing capability" },
    { value: "100%", label: "Rehab financing" },
  ];

  return (
    <section className="w-full py-20">
      <div className="max-w-container-max mx-auto px-20">
        <div className="grid grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-[48px] font-medium text-primary-blue leading-[1.2] tracking-[-0.02em]">
                {stat.value}
              </div>
              <div className="text-lg font-medium text-black mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
