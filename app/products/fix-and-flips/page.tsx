import Nav from "@/app/components/Nav";
import FixFlipsHero from "./FixFlipsHero";
import FixFlipsStats from "./FixFlipsStats";
import FixFlipsWhyUs from "./FixFlipsWhyUs";
import FixFlipsLoanDetails from "./FixFlipsLoanDetails";
import FixFlipsProcessSteps from "./FixFlipsProcessSteps";
import FixFlipsLoanStrategy from "./FixFlipsLoanStrategy";
import FixFlipsCaseStudies from "./FixFlipsCaseStudies";
import FixFlipsFAQ from "./FixFlipsFAQ";
import GradientSection from "@/app/components/GradientSection";
import EmailSubmissionSection from "@/app/components/EmailSubmissionSection";
import HeroFooterSection from "@/app/components/HeroFooterSection";
import Footer from "@/app/components/Footer";

export default function FixFlipsPage() {
  return (
    <>
      <Nav />
      <FixFlipsHero />

      <GradientSection>
        <FixFlipsStats />
        <FixFlipsWhyUs />
      </GradientSection>

      <GradientSection>
        <FixFlipsLoanDetails />
      </GradientSection>

      <GradientSection>
        <FixFlipsProcessSteps />
      </GradientSection>

      <GradientSection>
        <FixFlipsLoanStrategy />
      </GradientSection>
      <GradientSection>
        <FixFlipsCaseStudies />
      </GradientSection>

      <GradientSection>
        <FixFlipsFAQ />
      </GradientSection>

      <GradientSection>
        <EmailSubmissionSection />
      </GradientSection>

      <HeroFooterSection
        title="Ready to work?"
        subtitle="Upload your deal details now. You'll have an answer by end-of-day."
        subtitleSize="text-base"
        ctaText="BOOK A CALL"
      />
      <Footer />
    </>
  );
}
