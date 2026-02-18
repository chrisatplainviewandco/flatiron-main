import Image from "next/image";
import Section from "./shared/Section";
import Container from "./shared/Container";
import SectionHeader from "./shared/SectionHeader";
import CTALink from "./shared/CTALink";
import Grid from "./shared/Grid";

interface ClientType {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
}

const clientTypes: ClientType[] = [
  {
    id: "brokers",
    title: "For Brokers",
    description:
      "Expand your lending capacity with a partner that prioritizes speed. We offer competitive rates, protect your referral fees, and provide the reliable execution needed to get your clients to the closing table.",
    image: "/images/client-brokers.png",
    href: "/partners/brokers",
  },
  {
    id: "agents",
    title: "For Agents",
    description:
      "Help your clients win in competitive markets by removing financing hurdles. Our streamlined approval process turns contingencies into confidence, ensuring your deals close on time, every time.",
    image: "/images/client-agents.png",
    href: "/partners/real-estate-agents",
  },
  {
    id: "borrowers",
    title: "For Borrowers",
    description:
      "Access the liquidity you need to seize investment opportunities instantly. From fix-and-flip to ground-up construction, we offer flexible terms and rapid funding to fuel your portfolio growth.",
    image: "/images/client-borrowers.png",
    href: "/partners/investors",
  },
];

function ClientCard({ client }: { client: ClientType }) {
  return (
    <div className="flex flex-col gap-8">
      <div className="relative w-full aspect-square overflow-hidden rounded-2xl">
        <Image
          src={client.image}
          alt={client.title}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h3 className="text-display-sm text-near-black">{client.title}</h3>
          <p className="text-body-base text-neutral-gray-700">
            {client.description}
          </p>
        </div>
        <CTALink href={client.href}>Learn more</CTALink>
      </div>
    </div>
  );
}

export default function WhoWeWorkWithSection() {
  return (
    <Section paddingY="lg">
      <Container>
        <div className="mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-12 items-end">
            <div>
              <SectionHeader
                eyebrow="OUR CLIENTS"
                heading={
                  <>
                    Capital for{" "}
                    <span className="text-primary-blue">every role</span>.
                    <br />
                    Success for{" "}
                    <span className="text-primary-blue">every client</span>.
                  </>
                }
              />
            </div>
            <div className="flex flex-col items-end pt-0 lg:pt-24">
              <p className="text-body-md text-neutral-gray-700 leading-relaxed">
                Flatiron is the definitive choice for investors and brokers
                alike. We drive your real estate success through specialized
                capital, expert guidance, and unmatched service. No excuses,
                just results—no matter the challenge.
              </p>
            </div>
          </div>
        </div>

        <Grid columns={3} gap="md">
          {clientTypes.map((client) => (
            <ClientCard key={client.id} client={client} />
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
