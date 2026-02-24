import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import StatsGrid from "@/app/components/shared/StatsGrid";

export default function InvestorsStats() {
  const stats = [
    { value: "$1.5+ billion", label: "Funded" },
    { value: "Direct", label: "Lending" },
    { value: "7-day", label: "Closings" },
    { value: "48 hour", label: "Draws" },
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
