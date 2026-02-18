import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import StatsGrid from "@/app/components/shared/StatsGrid";

/**
 * Stats section for Stabilized Bridge page
 * - Four-column grid layout with center-aligned content
 * - Displays key lending metrics for bridge loans
 */
export default function StabilizedBridgeStats() {
  const stats = [
    { value: "12-24", label: "Month terms" },
    { value: "Interest-only", label: "Payments" },
    { value: "No", label: "Pre-Payment Penalty" },
    { value: "Fast", label: "5-day Close" },
  ];

  return (
    <Section paddingY="none" className="pt-12 pb-8 lg:pt-24 lg:pb-8">
      <Container>
        <StatsGrid
          stats={stats}
          columns={4}
          alignment="center"
          valueSize="md"
        />
      </Container>
    </Section>
  );
}
