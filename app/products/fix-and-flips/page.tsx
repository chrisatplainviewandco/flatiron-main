import Nav from "@/app/components/Nav";
import FixFlipsHero from "./FixFlipsHero";
import FixFlipsStats from "./FixFlipsStats";
import FixFlipsWhyUs from "./FixFlipsWhyUs";
import FixFlipsLoanDetails from "./FixFlipsLoanDetails";
import FixFlipsProcessSteps from "./FixFlipsProcessSteps";
import FixFlipsLoanStrategy from "./FixFlipsLoanStrategy";
import GradientSection from "@/app/components/GradientSection";

export default function FixFlipsPage() {
  return (
    <>
      <Nav />
      <FixFlipsHero />

      <GradientSection>
        <FixFlipsStats />
        <FixFlipsWhyUs />
      </GradientSection>

      <GradientSection>
        <FixFlipsLoanDetails />
      </GradientSection>

      <GradientSection>
        <FixFlipsProcessSteps />
      </GradientSection>

      <GradientSection>
        <FixFlipsLoanStrategy />
      </GradientSection>
    </>
  );
}
