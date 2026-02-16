import Nav from "@/app/components/Nav";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import HeroFooterSection from "@/app/components/HeroFooterSection";
import Footer from "@/app/components/Footer";

export default function CompanyPage() {
  return (
    <>
      <Nav />

      <Section paddingY="lg">
        <Container>
          <p className="text-body-md text-neutral-gray-600">Company page — sections coming soon.</p>
        </Container>
      </Section>

      <HeroFooterSection
        title="Ready to work?"
        subtitle="Upload your deal details now. You'll have an answer by end-of-day."
        ctaText="BOOK A CALL"
      />
      <Footer />
    </>
  );
}
