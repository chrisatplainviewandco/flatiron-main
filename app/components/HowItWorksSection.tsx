import Section from "./shared/Section";
import Container from "./shared/Container";
import SectionHeader from "./shared/SectionHeader";
import Button from "./shared/Button";
import StepCard from "./shared/StepCard";

interface Step {
  number: number;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: 1,
    title: "Get a quote, get pre-qualified.",
    description:
      "Get pre-authorized within hours of your submission with a rate lock",
  },
  {
    number: 2,
    title: "Finalize loan details.",
    description:
      "We will process the appraisal and title requirements after submission of all information.",
  },
  {
    number: 3,
    title: "Fund your project.",
    description:
      "Close deal within 5 business days of clear title and appraisal.",
  },
];

export default function HowItWorksSection() {
  return (
    <Section paddingY="lg">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Column - Header */}
          <div>
            <SectionHeader
              eyebrow="HOW IT WORKS"
              heading="Get funded in under 5 days."
              highlightWords={['under 5 days']}
              description="Here's how we turn capital raised into real returns."
            />
            <Button variant="primary" size="md" href="#get-quote" className="mt-8 uppercase">
              BOOK A CALL
            </Button>
          </div>

          {/* Right Column - Steps */}
          <div className="flex flex-col gap-4">
            {steps.map((step) => (
              <StepCard
                key={step.number}
                number={step.number}
                title={step.title}
                description={step.description}
              />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
