import Nav from "@/app/components/Nav";
import Footer from "@/app/components/Footer";
import PrivacyPolicyHero from "./PrivacyPolicyHero";
import PrivacyPolicyContent from "./PrivacyPolicyContent";

export default function PrivacyPolicyPage() {
  return (
    <>
      <Nav />
      <PrivacyPolicyHero />
      <PrivacyPolicyContent />
      <Footer />
    </>
  );
}
