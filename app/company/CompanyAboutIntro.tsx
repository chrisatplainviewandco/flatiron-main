import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

export default function CompanyAboutIntro() {
  return (
    <Section paddingY="lg">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          <h2 className="text-display-lg text-neutral-black">
            <span className="text-primary-blue">Your partner</span> in private
            lending.
          </h2>
          <p className="text-body-xl text-neutral-gray-700 leading-normal tracking-[-0.02em]">
            Flatiron Realty Capital is a privately funded real estate portfolio
            lender founded in 2018, offering alternative financing solutions to
            real estate developers, investors, brokers, and homebuilders
            nationwide. Headquartered in Great Neck, New York, we combine the
            personalized service of a local lender with institutional-grade
            execution capabilities and technology-driven infrastructure.
          </p>
        </div>
      </Container>
    </Section>
  );
}
