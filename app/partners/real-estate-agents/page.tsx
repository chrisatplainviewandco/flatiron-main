import Nav from "@/app/components/Nav";
import Footer from "@/app/components/Footer";
import GradientSection from "@/app/components/GradientSection";
import RealEstateAgentsHero from "./RealEstateAgentsHero";
import AgentsStats from "./AgentsStats";
import AgentsWhyUs from "./AgentsWhyUs";

export default function RealEstateAgentsPage() {
  return (
    <>
      <Nav />
      <RealEstateAgentsHero />

      <GradientSection>
        <AgentsStats />
        <AgentsWhyUs />
      </GradientSection>

      <Footer />
    </>
  );
}
