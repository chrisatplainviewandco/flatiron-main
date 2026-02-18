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
      <GradientSection>
        <RentalLoansStats />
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
        title="How much equity can you pull out today?"
        subtitle="Get a free rental analysis in minutes."
        subtitleSize="text-base"
        ctaText="BOOK A CALL"
        ctaClassName="text-base"
      />
      <Footer />
    </>
  );
}
