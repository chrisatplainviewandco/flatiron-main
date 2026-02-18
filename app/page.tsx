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
      {/* Global navigation + primary hero */}
      <Nav />
      <Hero />
      {/* Spacer between hero and content */}
      <div className="h-[100px]" />
      {/* Hero follow-up content grouped on gradient panel */}
      <GradientSection>
        <BigTextSection />
        <StatsSection />
        <LoanProductsSection />
      </GradientSection>

      {/* Credibility + process overview */}
      <GradientSection>
        <WhoWeWorkWithSection />
        <HowItWorksSection />
      </GradientSection>

      {/* Brand positioning narrative */}
      <GradientSection>
        <BrandStorySection />
      </GradientSection>

      {/* Coverage map + featured listings */}
      <GradientSection>
        <GeographicCoverageSection />
        <PropertyListingsSection />
      </GradientSection>

      {/* Social proof */}
      <GradientSection>
        <TestimonialsSection />
      </GradientSection>

      {/* Executive quote spotlight */}
      <GradientSection>
        <CEOQuoteSection />
      </GradientSection>
      {/* Value props + email capture */}
      <GradientSection>
        <WhyFlatironSection />
        <EmailSubmissionSection />
      </GradientSection>

      {/* Footer hero + global footer */}
      <HeroFooterSection />
      <Footer />
    </>
  );
}
