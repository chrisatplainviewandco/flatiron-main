import Section from "./shared/Section";
import Container from "./shared/Container";
import SectionHeader from "./shared/SectionHeader";
import Button from "./shared/Button";
import Card from "./shared/Card";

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

function StepCard({ step }: { step: Step }) {
  return (
    <Card padding="md">
      <div className="flex items-start gap-4">
        <div className="w-8 h-8 bg-primary-dark-blue rounded-full flex items-center justify-center shrink-0">
          <span className="text-neutral-white text-sm font-semibold">
            {step.number}
          </span>
        </div>
        <div>
          <h3 className="text-2xl font-medium text-neutral-black leading-[1.2] tracking-[-0.02em] mb-2">
            {step.title}
          </h3>
          <p className="text-base text-neutral-gray-600 leading-[1.5] tracking-[-0.02em]">
            {step.description}
          </p>
        </div>
      </div>
    </Card>
  );
}

export default function HowItWorksSection() {
  return (
    <Section paddingY="lg">
      <Container>
        <div className="grid grid-cols-2 gap-12 items-start">
          {/* Left Column - Header */}
          <div>
            <SectionHeader
              eyebrow="HOW IT WORKS"
              heading="Get funded in under 5 days."
              highlightWords={['under 5 days']}
              description="Here's how we turn capital raised into real returns."
            />
            <Button variant="primary" size="md" className="mt-8 uppercase">
              BOOK A CALL
            </Button>
          </div>

          {/* Right Column - Steps */}
          <div className="flex flex-col gap-4">
            {steps.map((step) => (
              <StepCard key={step.number} step={step} />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
