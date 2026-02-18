import Nav from "@/app/components/Nav";
import StabilizedBridgeHero from "./StabilizedBridgeHero";
import GradientSection from "@/app/components/GradientSection";
import StabilizedBridgeStats from "./StabilizedBridgeStats";
import StabilizedBridgeWhyUs from "./StabilizedBridgeWhyUs";
import StabilizedBridgeLoanDetails from "./StabilizedBridgeLoanDetails";
import StabilizedBridgeProcessSteps from "./StabilizedBridgeProcessSteps";
import StabilizedBridgeLoanStrategy from "./StabilizedBridgeLoanStrategy";
import StabilizedBridgeCaseStudies from "./StabilizedBridgeCaseStudies";
import StabilizedBridgeFAQ from "./StabilizedBridgeFAQ";
import EmailSubmissionSection from "@/app/components/EmailSubmissionSection";
import HeroFooterSection from "@/app/components/HeroFooterSection";
import Footer from "@/app/components/Footer";

export default function StabilizedBridgePage() {
  return (
    <>
      <Nav />
      <StabilizedBridgeHero />
      <GradientSection>
        <StabilizedBridgeStats />
        <StabilizedBridgeWhyUs />
      </GradientSection>
      <GradientSection>
        <StabilizedBridgeLoanDetails />
      </GradientSection>
      <GradientSection>
        <StabilizedBridgeProcessSteps />
      </GradientSection>
      <GradientSection>
        <StabilizedBridgeLoanStrategy />
      </GradientSection>
      <GradientSection>
        <StabilizedBridgeCaseStudies />
      </GradientSection>
      <GradientSection>
        <StabilizedBridgeFAQ />
      </GradientSection>
      <GradientSection>
        <EmailSubmissionSection />
      </GradientSection>
      <HeroFooterSection
        title="Don't let your equity sit idle."
        subtitle="Unlock your capital today with a fast Bridge Loan."
        subtitleSize="text-base"
        ctaText="GET A QUOTE IN MINUTES"
        ctaClassName="text-base"
      />
      <Footer />
    </>
  );
}
