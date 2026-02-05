import Section from "./shared/Section";
import Container from "./shared/Container";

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
    <Section paddingY="none" className="py-14">
      <Container>
        {/* Four-column grid: each stat has a large number + label */}
        <div className="grid grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-left">
              {/* Large number in brand blue */}
              <div className="text-display-xl font-normal text-primary-blue">
                {stat.number}
              </div>
              {/* Supporting label in black */}
              <div className="text-body-lg font-medium text-neutral-black mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
