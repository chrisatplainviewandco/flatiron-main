import Section from "./shared/Section";
import Container from "./shared/Container";
import AccentPill from "./AccentPill";

export default function GeographicCoverageSection() {
  return (
    <Section paddingY="lg">
      <Container>
        {/* Section Header - 2 Column */}
        <div className="mb-8 lg:mb-16">
          <AccentPill eyebrow="OUR REACH" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            <div>
              <h2 className="text-display-md">
                Nationwide <span className="text-primary-blue">reach.</span>
                <br />
                Local <span className="text-primary-blue">expertise.</span>
              </h2>
            </div>
            <p className="text-body-md text-neutral-gray-700 leading-relaxed pt-0">
              Real estate is local, but your access to capital shouldn&apos;t be
              limited by zip code. We combine the strength of a national balance
              sheet with deep, market-specific underwriting knowledge. Whether
              it&apos;s a fix-and-flip in Florida or a multi-family ground-up in
              Colorado, we understand the asset and the area.
            </p>
          </div>
        </div>

        {/* USA Map */}
        <div className="w-full">
          <img
            src="/images/us-map-coverage.svg"
            alt="Geographic coverage map of the United States"
            className="w-full h-auto"
          />
        </div>
      </Container>
    </Section>
  );
}
