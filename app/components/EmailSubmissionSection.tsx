import Section from "./shared/Section";
import Container from "./shared/Container";
import SectionHeader from "./shared/SectionHeader";
import ContactForm from "./shared/ContactForm";

export default function EmailSubmissionSection() {
  return (
    <Section paddingY="lg" id="get-quote">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left - Text Content */}
          <div>
            <SectionHeader
              eyebrow="CONTACT US"
              heading={<>Let&apos;s <span className="text-primary-blue">make it happen.</span></>}
              description="Share your contact details and one of our loan experts will be in touch immediately."
            />
          </div>

          {/* Right - Form Card */}
          <div className="bg-neutral-white rounded-2xl p-8 border border-overlay-light mt-0 lg:mt-22">
            <ContactForm buttonClassName="uppercase font-bold" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
