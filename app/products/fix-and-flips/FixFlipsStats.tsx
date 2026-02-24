import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import StatsGrid from "@/app/components/shared/StatsGrid";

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
    { value: "7-day", label: "Closing capability" },
    { value: "100%", label: "Rehab financing" },
  ];

  return (
    <Section paddingY="lg">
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
