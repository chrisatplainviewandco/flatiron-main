import Section from "./shared/Section";
import Container from "./shared/Container";

/**
 * Feature section with prominent headline + supporting body text
 * - Two-column layout (left: headline, right: body)
 * - Headline includes blue accent text for emphasis
 */
export default function BigTextSection() {
  return (
    <Section paddingY="lg">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Column - Headline: Large, bold statement with blue accent */}
          <h2 className="text-display-md text-neutral-black">
            Flatiron is the{" "}
            <span className="text-primary-blue">
              fastest and most active private lender
            </span>{" "}
            to luxury home builders in the country.
          </h2>

          {/* Right Column - Body Copy: Supporting narrative and context */}
          <p className="text-body-xl text-neutral-gray-900">
            Our borrowers and clients choose Flatiron over traditional banks and
            other lenders who have historically been slow to close loans and
            disburse draw funds. Flatiron and its clients thrive on efficiency.
          </p>
        </div>
      </Container>
    </Section>
  );
}
