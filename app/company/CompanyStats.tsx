import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import StatsGrid from "@/app/components/shared/StatsGrid";

const stats = [
  { value: "$2B+", label: "Assets under management" },
  { value: "8 years", label: "Of history delivery for our clients" },
];

export default function CompanyStats() {
  return (
    <Section paddingY="none" className="pb-12 lg:pb-24">
      <Container>
        <StatsGrid stats={stats} columns={2} alignment="left" valueSize="xl" labelClassName="text-display-sm font-medium leading-[120%] tracking-[-0.02em]" />
      </Container>
    </Section>
  );
}
