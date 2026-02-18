import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import StatsGrid from "@/app/components/shared/StatsGrid";

export default function BrokersStats() {
  const stats = [
    { value: "100%", label: "Broker protection" },
    { value: "Competitive", label: "Referral fees" },
    { value: "White-glove", label: "We handle paperwork" },
    { value: "Same-day", label: "Term sheets" },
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
