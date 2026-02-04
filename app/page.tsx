import Nav from "./components/Nav";
import Hero from "./components/Hero";
import BigTextSection from "./components/BigTextSection";
import StatsSection from "./components/StatsSection";
import LoanProductsSection from "./components/LoanProductsSection";
import WhoWeWorkWithSection from "./components/WhoWeWorkWithSection";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <div
        style={{
          background: "linear-gradient(180deg, #FFFFFF 0%, #F6F6F6 100%)",
        }}
      >
        <BigTextSection />
        <StatsSection />
        <LoanProductsSection />
      </div>
      <WhoWeWorkWithSection />
    </>
  );
}
