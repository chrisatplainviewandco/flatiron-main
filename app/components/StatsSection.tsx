import Section from "./shared/Section";
import Container from "./shared/Container";
import StatsGrid from "./shared/StatsGrid";

/**
 * Social proof section displaying key metrics
 * - Four-column grid layout
 * - Large blue numbers with supporting labels
 * - Used to build credibility and trust
 */
export default function StatsSection() {
  // Key performance metrics that demonstrate scale and success
  const stats = [
    { value: "10K+", label: "Transactions" },
    { value: "$1B+", label: "Capital Deployed" },
    { value: "96%", label: "Satisfaction Rating" },
    { value: "2.5k+", label: "Investors Supported" },
  ];

  return (
    <Section paddingY="none" className="py-14">
      <Container>
        <StatsGrid
          stats={stats}
          columns={4}
          alignment="left"
          valueSize="xl"
        />
      </Container>
    </Section>
  );
}
