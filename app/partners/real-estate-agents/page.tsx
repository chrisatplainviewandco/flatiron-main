import Nav from "@/app/components/Nav";
import Footer from "@/app/components/Footer";
import GradientSection from "@/app/components/GradientSection";
import HeroFooterSection from "@/app/components/HeroFooterSection";
import RealEstateAgentsHero from "./RealEstateAgentsHero";
import AgentsStats from "./AgentsStats";
import AgentsWhyUs from "./AgentsWhyUs";
import AgentsProductOffering from "./AgentsProductOffering";
import AgentsProcessSteps from "./AgentsProcessSteps";
import AgentsFAQ from "./AgentsFAQ";
import ContactFormSection from "@/app/components/shared/ContactFormSection";

export default function RealEstateAgentsPage() {
  return (
    <>
      <Nav />
      <RealEstateAgentsHero />

      <GradientSection>
        <AgentsStats />
        <AgentsWhyUs />
      </GradientSection>

      <GradientSection>
        <AgentsProductOffering />
      </GradientSection>

      <GradientSection>
        <AgentsProcessSteps />
      </GradientSection>

      <GradientSection>
        <AgentsFAQ />
      </GradientSection>

      <GradientSection>
        <ContactFormSection />
      </GradientSection>

      <HeroFooterSection
        title="Stop worrying about financing falling through."
        subtitle="Partner with the lender that closes."
        ctaText="PARTNER WITH US"
      />

      <Footer />
    </>
  );
}
