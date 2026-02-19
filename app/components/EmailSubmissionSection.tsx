import Section from "./shared/Section";
import Container from "./shared/Container";
import SectionHeader from "./shared/SectionHeader";
import Button from "./shared/Button";

export default function EmailSubmissionSection() {
  return (
    <Section paddingY="lg" id="get-quote">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left - Text Content */}
          <div>
            <SectionHeader
              eyebrow="CONTACT US"
              heading="Let's make it happen."
              highlightWords={["make it happen"]}
              description="Discover how we turn capital raised into real returns."
            />
          </div>

          {/* Right - Form Card */}
          <div className="bg-neutral-white rounded-2xl p-8 border border-overlay-light mt-0 lg:mt-22">
            <form className="space-y-4">
              {/* Name */}
              <input
                type="text"
                placeholder="Name"
                className="w-full px-4 py-3 border border-neutral-gray-200 rounded-lg text-body-md placeholder:text-neutral-gray-400"
              />

              {/* Email + Phone Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 border border-neutral-gray-200 rounded-lg text-body-md placeholder:text-neutral-gray-400"
                />
                <input
                  type="tel"
                  placeholder="Phone (optional)"
                  className="w-full px-4 py-3 border border-neutral-gray-200 rounded-lg text-body-md placeholder:text-neutral-gray-400"
                />
              </div>

              {/* Message */}
              <textarea
                placeholder="Enter a message"
                rows={5}
                className="w-full px-4 py-3 border border-neutral-gray-200 rounded-lg text-body-md placeholder:text-neutral-gray-400 resize-y"
              />

              {/* Submit Button */}
              <Button
                variant="primary"
                fullWidth
                className="uppercase font-bold"
              >
                BOOK A CALL
              </Button>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
}
