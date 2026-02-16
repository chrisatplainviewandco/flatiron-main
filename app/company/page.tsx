import Nav from "@/app/components/Nav";
import CompanyHero from "./CompanyHero";
import CompanyAboutIntro from "./CompanyAboutIntro";
import CompanyStats from "./CompanyStats";
import HeroFooterSection from "@/app/components/HeroFooterSection";
import Footer from "@/app/components/Footer";

export default function CompanyPage() {
  return (
    <>
      <Nav variant="light" />
      <CompanyHero />
      <CompanyAboutIntro />
      <CompanyStats />

      <HeroFooterSection
        title="Ready to work?"
        subtitle="Upload your deal details now. You'll have an answer by end-of-day."
        ctaText="BOOK A CALL"
      />
      <Footer />
    </>
  );
}
