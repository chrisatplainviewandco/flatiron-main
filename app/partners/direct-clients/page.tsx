import Nav from "@/app/components/Nav";
import Footer from "@/app/components/Footer";
import GradientSection from "@/app/components/GradientSection";
import HeroFooterSection from "@/app/components/HeroFooterSection";
import InvestorsHero from "./InvestorsHero";
import InvestorsStats from "./InvestorsStats";
import InvestorsWhyUs from "./InvestorsWhyUs";
import InvestorsProcessSteps from "./InvestorsProcessSteps";
import InvestorsFAQ from "./InvestorsFAQ";
import InvestorsContactForm from "./InvestorsContactForm";

export default function DirectClientsPage() {
  return (
    <>
      <Nav />
      <InvestorsHero />

      <GradientSection>
        <InvestorsStats />
        <InvestorsWhyUs />
      </GradientSection>

      <GradientSection>
        <InvestorsProcessSteps />
      </GradientSection>

      <GradientSection>
        <InvestorsFAQ />
      </GradientSection>

      <GradientSection>
        <InvestorsContactForm />
      </GradientSection>

      <HeroFooterSection
        title="Ready to scale?"
        subtitle="Get a term sheet today and see why top investors partner with Flatiron."
        ctaText="START YOUR APPLICATION"
      />

      <Footer />
    </>
  );
}
