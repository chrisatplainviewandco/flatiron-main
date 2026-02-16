import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

export default function CompanyAboutIntro() {
  return (
    <Section paddingY="lg">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          <h2 className="text-display-md text-neutral-black">
            <span className="text-primary-blue">Your partner</span> in private
            lending.
          </h2>
          <p className="text-body-lg text-neutral-gray-600 leading-relaxed">
            Flatiron Realty Capital is a private lending firm dedicated to
            providing fast, flexible financing for real estate investors. We
            specialize in fix-and-flip loans, rental property financing, and
            bridge lending — helping borrowers close deals quickly and grow
            their portfolios with confidence.
          </p>
        </div>
      </Container>
    </Section>
  );
}
