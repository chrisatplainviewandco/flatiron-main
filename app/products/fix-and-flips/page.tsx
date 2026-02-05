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

      <EmailSubmissionSection />
    </>
  );
}
