import AccentPill from "./AccentPill";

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
    <div className="bg-white p-6 rounded-xl border border-[#0000001A] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      <div className="flex items-start gap-4">
        <div className="w-8 h-8 bg-[#0050E6] rounded-full flex items-center justify-center shrink-0">
          <span className="text-white text-sm font-semibold">
            {step.number}
          </span>
        </div>
        <div>
          <h3 className="text-2xl font-medium text-black leading-[1.2] tracking-[-0.02em] mb-2">
            {step.title}
          </h3>
          <p className="text-base text-[#707070] leading-[1.5] tracking-[-0.02em]">
            {step.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function HowItWorksSection() {
  return (
    <section className="w-full py-20">
      <div className="max-w-360 mx-auto px-20">
        <div className="grid grid-cols-2 gap-12 items-start">
          {/* Left Column - Header */}
          <div>
            <div className="mb-10">
              <AccentPill />
            </div>
            <p className="text-xs font-semibold uppercase text-black tracking-wide mb-8">
              HOW IT WORKS
            </p>
            <h2 className="text-[48px] font-medium leading-[1.2] tracking-[-0.02em] mb-6">
              Get funded in{" "}
              <span className="text-[#0066FF]">under 5 days.</span>
            </h2>
            <p className="text-base text-[#707070] leading-[1.5] tracking-[-0.02em] mb-8">
              Here's how we turn capital raised into real returns.
            </p>
            <button className="px-8 py-3 bg-[#0050E6] text-white text-sm font-semibold uppercase rounded-full">
              BOOK A CALL
            </button>
          </div>

          {/* Right Column - Steps */}
          <div className="flex flex-col gap-4">
            {steps.map((step) => (
              <StepCard key={step.number} step={step} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
