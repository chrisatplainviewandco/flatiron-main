import AccentPill from "@/app/components/AccentPill";
import Card from "@/app/components/shared/Card";
import Button from "@/app/components/shared/Button";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

export default function InvestorsProcessSteps() {
  const steps = [
    {
      number: 1,
      title: "Connect Us",
      description:
        "Send us your investor client (or have them call us).",
    },
    {
      number: 2,
      title: "We Execute",
      description:
        "We issue the term sheet and clear title immediately. You stay in the loop the whole time.",
    },
    {
      number: 3,
      title: "You Close",
      description:
        "We wire the funds. You hand over the keys and collect your commission.",
    },
  ];

  return (
    <Section paddingY="lg">
      <Container>
        <AccentPill eyebrow="THE PROCESS" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left Column - Header + CTA */}
          <div>
            <h2 className="text-display-lg text-neutral-black mb-4">
              You sell the house.{" "}
              <span className="text-primary-blue">We handle the money.</span>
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
                    <span className="text-neutral-white text-sm font-semibold">
                      {step.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-display-sm font-medium text-neutral-black leading-[120%] tracking-[-0.02em] mb-1">
                      {step.title}
                    </h3>
                    <p className="text-base text-neutral-gray-700 leading-relaxed">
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
