import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import StatsGrid from "@/app/components/shared/StatsGrid";

export default function RentalLoansStats() {
  const stats = [
    { value: "No", label: "Tax returns required" },
    { value: "No", label: "Employment verification" },
    { value: "No", label: "DTI calculations" },
    { value: "30-year", label: "Fixed terms" },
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
