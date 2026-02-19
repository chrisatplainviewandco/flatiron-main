import Nav from "@/app/components/Nav";
import CompanyHero from "./CompanyHero";
import CompanyAboutIntro from "./CompanyAboutIntro";
import CompanyStats from "./CompanyStats";
import CEOQuoteSection from "@/app/components/CEOQuoteSection";
import CompanyWhatWeDo from "./CompanyWhatWeDo";
import CompanyByTheNumbers from "./CompanyByTheNumbers";
import CompanyOurApproach from "./CompanyOurApproach";
import CompanyOurTechnology from "./CompanyOurTechnology";
import CompanyOurReach from "./CompanyOurReach";
import CompanyOurLeadership from "./CompanyOurLeadership";
import EmailSubmissionSection from "@/app/components/EmailSubmissionSection";
import HeroFooterSection from "@/app/components/HeroFooterSection";
import Footer from "@/app/components/Footer";
import GradientSection from "../components/GradientSection";

export default function CompanyPage() {
  return (
    <>
      <Nav variant="light" />
      <CompanyHero />
      <GradientSection>
        <CompanyAboutIntro />
        <CompanyStats />
        <CEOQuoteSection />
      </GradientSection>

      <GradientSection>
        <CompanyWhatWeDo />
      </GradientSection>

      <GradientSection>
        <CompanyByTheNumbers />
      </GradientSection>

      <GradientSection>
        <CompanyOurApproach />
        <CompanyOurTechnology />
        <CompanyOurReach />
      </GradientSection>

      <GradientSection>
        <CompanyOurLeadership />
      </GradientSection>

      <GradientSection>
        <EmailSubmissionSection />
      </GradientSection>

      <HeroFooterSection
        title="Ready to work?"
        subtitle="Upload your deal details now. You'll have an answer by end-of-day."
        ctaText="BOOK A CALL"
        ctaHref="#get-quote"
      />
      <Footer />
    </>
  );
}
