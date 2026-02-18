import AccentPill from "@/app/components/AccentPill";
import Card from "@/app/components/shared/Card";
import Button from "@/app/components/shared/Button";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

export default function FixFlipsProcessSteps() {
  const steps = [
    {
      number: 1,
      title: "Submit deal (10 minutes)",
      description: "Tell us about the property and your experience.",
    },
    {
      number: 2,
      title: "Get term sheet (Same day)",
      description: "We review the numbers and issue a commitment immediately.",
    },
    {
      number: 3,
      title: "Fund & fix (5 days)",
      description:
        "We handle title and appraisal fast so you can start renovations.",
    },
  ];

  return (
    <Section paddingY="none" className="py-12 lg:py-24">
      <Container>
        <AccentPill eyebrow="The Process" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left Column - Header + CTA */}
          <div>
            <h2 className="text-display-lg text-neutral-black mb-4">
              How fast can we close?
            </h2>

            <p className="text-body-md text-neutral-gray-700 leading-relaxed mb-8">
              Here&apos;s how we turn capital raised into real returns.
            </p>

            <Button variant="primary" size="md" className="uppercase">
              Book A Call
            </Button>
          </div>

          {/* Right Column - Process Steps */}
          <div className="flex flex-col gap-4">
            {steps.map((step) => (
              <Card key={step.number} padding="md">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary-dark-blue rounded-full flex items-center justify-center shrink-0">
                    <span className="text-neutral-white text-lg font-medium leading-normal tracking-[-0.02em]">
                      {step.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-display-sm font-medium text-neutral-black leading-[120%] tracking-[-0.02em] mb-1">
                      {step.title}
                    </h3>
                    <p className="text-base font-normal leading-normal tracking-[-0.02em] text-neutral-gray-700">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
