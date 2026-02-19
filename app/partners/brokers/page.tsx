import Nav from "@/app/components/Nav";
import Footer from "@/app/components/Footer";
import BrokersHero from "./BrokersHero";
import BrokersStats from "./BrokersStats";
import BrokersWhyUs from "./BrokersWhyUs";
import BrokersProductOffering from "./BrokersProductOffering";
import BrokersProcessSteps from "./BrokersProcessSteps";
import BrokersFAQ from "./BrokersFAQ";
import BrokersContactForm from "./BrokersContactForm";
import HeroFooterSection from "@/app/components/HeroFooterSection";
import GradientSection from "@/app/components/GradientSection";

export default function BrokersPage() {
  return (
    <>
      <Nav />
      <BrokersHero />

      <GradientSection>
        <BrokersStats />
        <BrokersWhyUs />
      </GradientSection>

      <GradientSection>
        <BrokersProductOffering />
      </GradientSection>

      <GradientSection>
        <BrokersProcessSteps />
      </GradientSection>

      <GradientSection>
        <BrokersFAQ />
      </GradientSection>

      <GradientSection>
        <BrokersContactForm />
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
