import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import AccentPill from "@/app/components/AccentPill";
import ContactForm from "@/app/components/shared/ContactForm";

export default function AgentsContactForm() {
  return (
    <Section paddingY="lg" id="get-quote">
      <Container>
        <AccentPill eyebrow="CONTACT US" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left - Text Content */}
          <div>
            <h2 className="text-display-md text-neutral-black mb-4">
              Let&apos;s <span className="text-primary-blue">make it happen.</span>
            </h2>

            <p className="text-base text-neutral-gray-700 leading-relaxed">
              Stop worrying about financing falling through. Have confidence in
              your financing with Flatiron.
            </p>
          </div>

          {/* Right - Form Card */}
          <div className="bg-neutral-white rounded-2xl p-8 shadow-sm border border-overlay-light">
            <ContactForm buttonClassName="uppercase font-semibold" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
