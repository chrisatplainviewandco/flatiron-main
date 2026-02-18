import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import AccentPill from "@/app/components/AccentPill";

const stats = [
  {
    value: "$1+ billion",
    label: "Total credit facilities secured (as of Q2 2026)",
  },
  {
    value: "UBS O'Connor Capital Solutions",
    label: "Strategic co-investment partnership",
  },
  { value: "$435 million", label: "Lifetime bridge loan originations" },
  { value: "800+ mortgages", label: "Mortgage loans funded" },
  { value: "$2+ billion", label: "In assets under management" },
];

export default function CompanyByTheNumbers() {
  return (
    <Section paddingY="lg">
      <Container>
        {/* Top: Eyebrow + Headline + Description */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-4 mb-12 lg:mb-16">
          <div>
            <AccentPill eyebrow="BY THE NUMBERS" />
            <h2 className="text-display-lg text-neutral-black">
              Precision execution,{" "}
              <span className="text-primary-blue">built with trust.</span>
            </h2>
          </div>
          <p className="text-body-lg text-neutral-gray-700 leading-relaxed lg:pt-24">
            Since inception, Flatiron has maintained a strong commitment to
            disciplined underwriting and capital preservation, with zero
            principal losses to date. Our founders have collectively conducted
            over $1 billion in real estate transactions across their careers.
          </p>
        </div>

        {/* Bottom: Photo + Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          <div className="h-full">
            <img
              src="/images/company-meeting.png"
              alt="Business meeting at Flatiron Realty Capital"
              className="w-full h-full rounded-2xl object-cover"
            />
          </div>

          <div className="flex flex-col gap-6">
            {stats.map((stat) => (
              <div
                key={stat.value}
                className="border-l-4 border-primary-blue pl-6"
              >
                <div
                  className={
                    stat.value === "UBS O'Connor Capital Solutions"
                      ? "text-display-sm text-neutral-black"
                      : "text-display-lg text-neutral-black"
                  }
                >
                  {stat.value}
                </div>
                <div className="text-body-base text-neutral-gray-700 leading-normal tracking-[-0.02em]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
