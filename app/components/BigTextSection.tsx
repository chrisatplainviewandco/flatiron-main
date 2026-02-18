import Section from "./shared/Section";
import Container from "./shared/Container";

/**
 * Feature section with prominent headline + supporting body text
 * - Two-column layout (left: headline, right: body)
 * - Headline includes blue accent text for emphasis
 */
export default function BigTextSection() {
  return (
    <Section paddingY="none" className="h-[372px] flex items-center">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Column - Headline: Large, bold statement with blue accent */}
          <h2 className="text-display-md text-neutral-black">
            Flatiron is the{" "}
            <span className="text-primary-blue">
              fastest, most active private lender
            </span>{" "}
            to luxury homes in the country.
          </h2>

          {/* Right Column - Body Copy: Supporting narrative and context */}
          <p className="text-body-xl text-neutral-gray-900">
            Traditional lenders and banks are slow and inefficient. Flatiron was
            built for serious operators and investors who need access to capital
            fast. With billions deployed at light speed, we deliver when timing
            matters the most by removing the red tape from securing funding with
            over 1,800 mortgage bankers and mortgage brokers actively transacting
            with us.
          </p>
        </div>
      </Container>
    </Section>
  );
}
