/**
 * Social proof section displaying key metrics
 * - Four-column grid layout
 * - Large blue numbers with supporting labels
 * - Used to build credibility and trust
 */
export default function StatsSection() {
  // Key performance metrics that demonstrate scale and success
  const stats = [
    { number: "10K+", label: "Transactions" },
    { number: "$1B+", label: "Capital Deployed" },
    { number: "96%", label: "Satisfaction Rating" },
    { number: "2.5k+", label: "Investors Supported" },
  ];

  return (
    <section className="w-full py-14">
      <div className="max-w-360 mx-auto px-20">
        {/* Four-column grid: each stat has a large number + label */}
        <div className="grid grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-left">
              {/* Large number in brand blue */}
              <div className="text-[72px] font-normal text-[#0066FF] leading-[1.2] tracking-[-0.02em]">
                {stat.number}
              </div>
              {/* Supporting label in black */}
              <div className="text-[18px] font-medium text-black leading-[1.2] tracking-[-0.02em] mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
