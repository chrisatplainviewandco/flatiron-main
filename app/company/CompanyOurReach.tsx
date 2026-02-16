import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import AccentPill from "@/app/components/AccentPill";

export default function CompanyOurReach() {
  return (
    <Section paddingY="lg">
      <Container>
        {/* Top: Eyebrow + Headline + Description */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-12 lg:mb-16">
          <div>
            <AccentPill eyebrow="OUR REACH" />
            <h2 className="text-display-md text-neutral-black">
              Warp speed capital,{" "}
              <span className="text-primary-blue">coast-to-coast.</span>
            </h2>
          </div>
          <p className="text-body-lg text-neutral-gray-700 leading-relaxed lg:pt-24">
            We provide lending opportunities throughout the United States, with
            active presence in New York, New Jersey, Connecticut, Pennsylvania,
            Florida, Texas, California, Arizona, Colorado, and beyond.
          </p>
        </div>

        {/* Bottom: US Map */}
        <div>
          <img
            src="/images/us-map-coverage.svg"
            alt="Map of the United States showing Flatiron Realty Capital lending coverage"
            className="w-full h-auto"
          />
        </div>
      </Container>
    </Section>
  );
}
