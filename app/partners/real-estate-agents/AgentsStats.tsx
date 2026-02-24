import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import StatsGrid from "@/app/components/shared/StatsGrid";

export default function AgentsStats() {
  const stats = [
    { value: "Same-day", label: "Proof of funds" },
    { value: "5-day", label: "Closing speed" },
  ];

  return (
    <Section paddingY="lg">
      <Container>
        <StatsGrid
          stats={stats}
          columns={2}
          alignment="center"
          valueSize="md"
        />
      </Container>
    </Section>
  );
}
