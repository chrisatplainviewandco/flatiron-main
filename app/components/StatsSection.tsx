export default function StatsSection() {
  const stats = [
    { number: "10K+", label: "Transactions" },
    { number: "$1B+", label: "Capital Deployed" },
    { number: "96%", label: "Satisfaction Rating" },
    { number: "2.5k+", label: "Investors Supported" },
  ];

  return (
    <section className="w-full bg-white py-24 px-20">
      <div className="max-w-360 mx-auto">
        <div className="grid grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-left">
              <div className="text-[72px] font-normal text-[#0066FF] leading-[1.2] tracking-[-0.02em]">
                {stat.number}
              </div>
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
