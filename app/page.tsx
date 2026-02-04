import Nav from "./components/Nav";
import Hero from "./components/Hero";
import BigTextSection from "./components/BigTextSection";
import StatsSection from "./components/StatsSection";
import LoanProductsSection from "./components/LoanProductsSection";
import WhoWeWorkWithSection from "./components/WhoWeWorkWithSection";
import GradientSection from "./components/GradientSection";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <GradientSection>
        <BigTextSection />
        <StatsSection />
        <LoanProductsSection />
      </GradientSection>
      <WhoWeWorkWithSection />
    </>
  );
}
