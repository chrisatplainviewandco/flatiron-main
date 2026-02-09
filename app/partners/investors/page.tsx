import Nav from "@/app/components/Nav";
import Footer from "@/app/components/Footer";
import GradientSection from "@/app/components/GradientSection";
import InvestorsHero from "./InvestorsHero";
import InvestorsStats from "./InvestorsStats";
import InvestorsWhyUs from "./InvestorsWhyUs";

export default function InvestorsPage() {
  return (
    <>
      <Nav />
      <InvestorsHero />

      <GradientSection>
        <InvestorsStats />
        <InvestorsWhyUs />
      </GradientSection>

      <Footer />
    </>
  );
}
