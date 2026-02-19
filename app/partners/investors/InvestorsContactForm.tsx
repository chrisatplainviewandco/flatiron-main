import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import AccentPill from "@/app/components/AccentPill";
import Button from "@/app/components/shared/Button";

export default function InvestorsContactForm() {
  return (
    <Section paddingY="lg" id="get-quote">
      <Container>
        <AccentPill eyebrow="CONTACT US" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left - Text Content */}
          <div>
            <h2 className="text-display-md text-neutral-black mb-4">
              Let&apos;s <span className="text-primary-blue">make it happen</span>.
            </h2>

            <p className="text-base text-neutral-gray-700 leading-relaxed">
              Discover how we turn capital raised into real returns.
            </p>
          </div>

          {/* Right - Form Card */}
          <div className="bg-neutral-white rounded-2xl p-8 shadow-sm border border-overlay-light">
            <form className="space-y-4">
              {/* Name */}
              <input
                type="text"
                placeholder="Name"
                className="w-full px-4 py-3 border border-neutral-gray-200 rounded-lg text-base placeholder:text-neutral-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              />

              {/* Email + Phone Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 border border-neutral-gray-200 rounded-lg text-base placeholder:text-neutral-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                />
                <input
                  type="tel"
                  placeholder="Phone (optional)"
                  className="w-full px-4 py-3 border border-neutral-gray-200 rounded-lg text-base placeholder:text-neutral-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                />
              </div>

              {/* Message */}
              <textarea
                placeholder="Enter a message"
                rows={5}
                className="w-full px-4 py-3 border border-neutral-gray-200 rounded-lg text-base placeholder:text-neutral-gray-400 resize-y focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              />

              {/* Submit Button */}
              <Button variant="primary" fullWidth className="uppercase font-semibold">
                BOOK A CALL
              </Button>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
}
