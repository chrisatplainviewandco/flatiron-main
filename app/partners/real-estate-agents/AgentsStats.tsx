import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import StatsGrid from "@/app/components/shared/StatsGrid";

export default function AgentsStats() {
  const stats = [
    { value: "Same-day", label: "Proof of funds" },
    { value: "No", label: "Tax returns required" },
    { value: "No", label: "DTI/Income Verification" },
    { value: "5-day", label: "Closing speed" },
  ];

  return (
    <Section paddingY="none" className="lg:pt-24 lg:pb-8">
      <Container>
        <StatsGrid
          stats={stats}
          columns={4}
          alignment="center"
          valueSize="md"
          labelStyle="body"
        />
      </Container>
    </Section>
  );
}
