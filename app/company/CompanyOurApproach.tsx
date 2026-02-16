import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import AccentPill from "@/app/components/AccentPill";

const approaches = [
  {
    image: "/images/approach-leverage.png",
    alt: "Financial chart showing conservative growth",
    title: "Conservative leverage",
    description: "Target loan-to-value ratios below 70%.",
  },
  {
    image: "/images/approach-collateral.png",
    alt: "Luxury residential property with pool",
    title: "Strong collateral",
    description: "First-lien positions on high-quality real estate assets.",
  },
  {
    image: "/images/approach-guarantees.png",
    alt: "Professional discussing loan terms",
    title: "Personal guarantees",
    description: "Additional downside protection from borrowers.",
  },
  {
    image: "/images/approach-servicing.png",
    alt: "Team members in a business meeting",
    title: "In-house servicing",
    description:
      "Fully integrated team ensuring hands-on portfolio management.",
  },
];

export default function CompanyOurApproach() {
  return (
    <Section paddingY="lg">
      <Container>
        {/* Top: Eyebrow + Headline + Description */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-12 lg:mb-16">
          <div>
            <AccentPill eyebrow="OUR APPROACH" />
            <h2 className="text-display-md text-neutral-black">
              A{" "}
              <span className="text-primary-blue">
                disciplined, risk-first
              </span>{" "}
              investment framework.
            </h2>
          </div>
          <p className="text-body-lg text-neutral-gray-600 leading-relaxed lg:pt-16">
            We employ a &quot;belt and suspenders&quot; philosophy to
            underwriting, simultaneously evaluating loan collateral, borrower
            profiles, and business plans.
          </p>
        </div>

        {/* Bottom: 4-column card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {approaches.map((item) => (
            <div key={item.title}>
              <img
                src={item.image}
                alt={item.alt}
                className="w-full aspect-square object-cover rounded-2xl mb-6"
              />
              <h3 className="text-heading-md text-neutral-black mb-2">
                {item.title}
              </h3>
              <p className="text-body-md text-neutral-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
