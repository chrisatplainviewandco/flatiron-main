import Nav from "@/app/components/Nav";
import StabilizedBridgeHero from "./StabilizedBridgeHero";
import GradientSection from "@/app/components/GradientSection";
import StabilizedBridgeStats from "./StabilizedBridgeStats";
import StabilizedBridgeWhyUs from "./StabilizedBridgeWhyUs";
import Footer from "@/app/components/Footer";

export default function StabilizedBridgePage() {
  return (
    <>
      <Nav />
      <StabilizedBridgeHero />
      <GradientSection>
        <StabilizedBridgeStats />
        <StabilizedBridgeWhyUs />
      </GradientSection>
      <Footer />
    </>
  );
}
