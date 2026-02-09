import Nav from "@/app/components/Nav";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import Footer from "@/app/components/Footer";

export default function RealEstateAgentsPage() {
  return (
    <>
      <Nav />

      {/* Hero Section */}
      <Section paddingY="lg" background="navy">
        <Container>
          <div className="py-20 text-center">
            <h1 className="text-display-xl text-neutral-white mb-6">
              Grow with <span className="text-primary-blue">Flatiron</span>
            </h1>
            <p className="text-body-lg text-neutral-white/80 max-w-3xl mx-auto">
              Supporting real estate agents with flexible financing solutions.
            </p>
          </div>
        </Container>
      </Section>

      {/* Placeholder Content */}
      <Section paddingY="lg">
        <Container>
          <div className="text-center">
            <h2 className="text-display-md text-neutral-black mb-6">
              Real Estate Agents Page Content
            </h2>
            <p className="text-body-lg text-neutral-gray-600">
              This page is ready for content implementation.
            </p>
          </div>
        </Container>
      </Section>

      <Footer />
    </>
  );
}
