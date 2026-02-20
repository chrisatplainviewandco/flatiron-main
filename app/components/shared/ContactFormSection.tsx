import Section from "./Section";
import Container from "./Container";
import AccentPill from "../AccentPill";
import ContactForm from "./ContactForm";

interface ContactFormSectionProps {
  eyebrow?: string;
  heading?: React.ReactNode;
  description?: string;
  buttonText?: string;
}

export default function ContactFormSection({
  eyebrow = "CONTACT US",
  heading = (
    <>
      Let&apos;s <span className="text-primary-blue">make it happen.</span>
    </>
  ),
  description = "Discover how we turn capital raised into real returns.",
  buttonText = "BOOK A CALL",
}: ContactFormSectionProps) {
  return (
    <Section paddingY="lg">
      <Container>
        <AccentPill eyebrow={eyebrow} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left - Text Content */}
          <div>
            <h2 className="text-display-lg text-neutral-black mb-4">
              {heading}
            </h2>
            <p className="text-body-md text-neutral-gray-700">{description}</p>
          </div>

          {/* Right - Form Card */}
          <div className="bg-neutral-white rounded-2xl p-8 border border-overlay-light">
            <ContactForm
              buttonText={buttonText}
              buttonClassName="uppercase font-semibold"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
