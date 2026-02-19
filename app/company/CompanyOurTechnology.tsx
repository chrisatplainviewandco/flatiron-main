import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import AccentPill from "@/app/components/AccentPill";

export default function CompanyOurTechnology() {
  return (
    <Section paddingY="lg">
      <Container>
        {/* Top: Eyebrow + Headline + Description */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-12 lg:mb-16">
          <div>
            <AccentPill eyebrow="OUR TECHNOLOGY" />
            <h2 className="text-display-md text-neutral-black">
              <span className="text-primary-blue">
                Intelligent infrastructure
              </span>{" "}
              for modern lending
            </h2>
          </div>
          <p className="text-body-lg text-neutral-gray-700 leading-relaxed lg:pt-24">
            Our proprietary platform, IronLinc&trade;, delivers machine learning
            and technology-driven automation to power underwriting and
            investment operations&mdash;giving borrowers transparency and speed
            throughout the loan process.
          </p>
        </div>

        {/* Bottom: Dashboard Image — hidden for now, to be replaced */}
        {/* <div>
          <img
            src="/images/company-technology-dashboard.png"
            alt="IronLinc technology platform dashboard showing analytics and data visualization"
            className="w-full rounded-2xl object-cover"
          />
        </div> */}
      </Container>
    </Section>
  );
}
