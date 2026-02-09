import Nav from "@/app/components/Nav";
import Footer from "@/app/components/Footer";
import BrokersHero from "./BrokersHero";
import BrokersStats from "./BrokersStats";
import BrokersWhyUs from "./BrokersWhyUs";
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
      <Footer />
    </>
  );
}
