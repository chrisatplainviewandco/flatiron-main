import Nav from "@/app/components/Nav";
import GradientSection from "@/app/components/GradientSection";
import EmailSubmissionSection from "@/app/components/EmailSubmissionSection";
import HeroFooterSection from "@/app/components/HeroFooterSection";
import Footer from "@/app/components/Footer";
import RecentDealsHero from "./RecentDealsHero";
import RecentDealsListingsSection from "./RecentDealsListingsSection";

export default function RecentDealsPage() {
  return (
    <>
      <Nav />
      <RecentDealsHero />

      <GradientSection>
        <RecentDealsListingsSection />
      </GradientSection>

      <GradientSection>
        <EmailSubmissionSection />
      </GradientSection>

      <HeroFooterSection
        title="Have a transaction to discuss?"
        subtitle="Share your deal details today and we&apos;ll respond by end-of-day."
        ctaText="BOOK A CALL"
        ctaHref="#get-quote"
      />
      <Footer />
    </>
  );
}

