import Nav from "./components/Nav";
import Hero from "./components/Hero";
import BigTextSection from "./components/BigTextSection";
import StatsSection from "./components/StatsSection";
import LoanProductsSection from "./components/LoanProductsSection";
import BrandStorySection from "./components/BrandStorySection";
import GeographicCoverageSection from "./components/GeographicCoverageSection";
import PropertyListingsSection from "./components/PropertyListingsSection";
import HowItWorksSection from "./components/HowItWorksSection";
import WhoWeWorkWithSection from "./components/WhoWeWorkWithSection";
import GradientSection from "./components/GradientSection";
import TestimonialsSection from "./components/TestimonialsSection";
import CEOQuoteSection from "./components/CEOQuoteSection";
import WhyFlatironSection from "./components/WhyFlatironSection";
import EmailSubmissionSection from "./components/EmailSubmissionSection";
import HeroFooterSection from "./components/HeroFooterSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <GradientSection>
        <BigTextSection />
        <StatsSection />
        <LoanProductsSection />
      </GradientSection>

      <GradientSection>
        <WhoWeWorkWithSection />
        <HowItWorksSection />
      </GradientSection>

      <GradientSection>
        <BrandStorySection />
      </GradientSection>

      <GradientSection>
        <GeographicCoverageSection />
        <PropertyListingsSection />
      </GradientSection>

      <GradientSection>
        <TestimonialsSection />
      </GradientSection>

      <GradientSection>
        <CEOQuoteSection />
      </GradientSection>
      <GradientSection>
        <WhyFlatironSection />
        <EmailSubmissionSection />
      </GradientSection>

      <HeroFooterSection />
      <Footer />
    </>
  );
}
