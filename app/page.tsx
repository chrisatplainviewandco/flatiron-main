import Nav from "./components/Nav";
import Hero from "./components/Hero";
import BigTextSection from "./components/BigTextSection";
import StatsSection from "./components/StatsSection";
import LoanProductsSection from "./components/LoanProductsSection";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <BigTextSection />
      <StatsSection />
      <LoanProductsSection />
    </>
  );
}
