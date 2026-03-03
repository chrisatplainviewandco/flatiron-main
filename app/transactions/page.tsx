import Nav from "@/app/components/Nav";
import GradientSection from "@/app/components/GradientSection";
import EmailSubmissionSection from "@/app/components/EmailSubmissionSection";
import HeroFooterSection from "@/app/components/HeroFooterSection";
import Footer from "@/app/components/Footer";
import TransactionsHero from "./TransactionsHero";
import TransactionsListingsSection from "./TransactionsListingsSection";

export default function TransactionsPage() {
  return (
    <>
      <Nav variant="light" />
      <TransactionsHero />

      <GradientSection>
        <TransactionsListingsSection />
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

