import Nav from "@/app/components/Nav";
import RentalLoansHero from "./RentalLoansHero";
import RentalLoansStats from "./RentalLoansStats";
import RentalLoansWhyUs from "./RentalLoansWhyUs";
import RentalLoansLoanDetails from "./RentalLoansLoanDetails";
import RentalLoansProcessSteps from "./RentalLoansProcessSteps";
import RentalLoansLoanStrategy from "./RentalLoansLoanStrategy";
import RentalLoansCaseStudies from "./RentalLoansCaseStudies";
import RentalLoansFAQ from "./RentalLoansFAQ";
import GradientSection from "@/app/components/GradientSection";
import EmailSubmissionSection from "@/app/components/EmailSubmissionSection";
import HeroFooterSection from "@/app/components/HeroFooterSection";
import Footer from "@/app/components/Footer";

export default function RentalLoansPage() {
  return (
    <>
      <Nav />
      <RentalLoansHero />
      <RentalLoansStats />

      <GradientSection>
        <RentalLoansWhyUs />
      </GradientSection>

      <GradientSection>
        <RentalLoansLoanDetails />
      </GradientSection>

      <GradientSection>
        <RentalLoansProcessSteps />
      </GradientSection>

      <GradientSection>
        <RentalLoansLoanStrategy />
      </GradientSection>

      <GradientSection>
        <RentalLoansCaseStudies />
      </GradientSection>

      <GradientSection>
        <RentalLoansFAQ />
      </GradientSection>

      <GradientSection>
        <EmailSubmissionSection />
      </GradientSection>

      <HeroFooterSection
        title="Ready to work?"
        subtitle="Upload your deal details now. You'll have an answer by end-of-day."
        ctaText="BOOK A CALL"
      />
      <Footer />
    </>
  );
}
