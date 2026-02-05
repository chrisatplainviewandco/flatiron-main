import AccentPill from "@/app/components/AccentPill";
import Card from "@/app/components/shared/Card";
import Button from "@/app/components/shared/Button";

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
    <section className="w-full py-24">
      <div className="max-w-container-max mx-auto px-20">
        <AccentPill eyebrow="The Process" eyebrowMargin="mb-6" />

        <div className="grid grid-cols-2 gap-16 items-start">
          {/* Left Column - Header + CTA */}
          <div>
            <h2 className="text-[48px] font-medium text-black leading-[1.2] tracking-[-0.02em] mb-4">
              How fast can we close?
            </h2>

            <p className="text-base text-neutral-gray-600 leading-relaxed mb-8">
              Here's how we turn capital raised into real returns.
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
                    <h3 className="text-xl font-medium text-black leading-tight mb-1">
                      {step.title}
                    </h3>
                    <p className="text-base text-neutral-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
