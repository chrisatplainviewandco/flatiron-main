import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import AccentPill from "@/app/components/AccentPill";

export default function CompanyWhatWeDo() {
  return (
    <Section paddingY="lg">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left - Text Content */}
          <div>
            <AccentPill eyebrow="WHAT WE DO" />

            <h2 className="text-display-md text-neutral-black mb-6">
              Speed, scale, and{" "}
              <span className="text-primary-blue">certainty of capital.</span>
            </h2>

            <p className="text-body-lg text-neutral-gray-700 leading-relaxed mb-6">
              We specialize in bridge loans, construction and rehabilitation
              financing, and 30-year rental investment products—providing
              holistic solutions for both short-term and long-term financing
              needs. Our loan products range from $100K to $10M, with a
              particular expertise in financing luxury residential projects.
            </p>

            <p className="text-body-lg text-neutral-gray-700 leading-relaxed">
              As a direct lender, we make decisions in-house and fast. We
              deliver same-day loan commitments and can close within five
              business days of receiving a clean appraisal and title.
            </p>
          </div>

          {/* Right - Office Photo */}
          <div className="lg:pt-24">
            <img
              src="/images/company-office.png"
              alt="Flatiron Realty Capital office"
              className="w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
