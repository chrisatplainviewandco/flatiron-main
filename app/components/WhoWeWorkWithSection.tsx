import Image from "next/image";
import { ChevronRight } from "lucide-react";
import AccentPill from "./AccentPill";

interface ClientType {
  id: string;
  title: string;
  description: string;
  image: string;
}

const clientTypes: ClientType[] = [
  {
    id: "brokers",
    title: "For Brokers",
    description:
      "Expand your lending capacity with a partner that prioritizes speed. We offer competitive rates, protect your referral fees, and provide the reliable execution needed to get your clients to the closing table.",
    image: "/images/client-brokers.png",
  },
  {
    id: "agents",
    title: "For Agents",
    description:
      "Help your clients win in competitive markets by removing financing hurdles. Our streamlined approval process turns contingencies into confidence, ensuring your deals close on time, every time.",
    image: "/images/client-agents.png",
  },
  {
    id: "borrowers",
    title: "For Borrowers",
    description:
      "Access the liquidity you need to seize investment opportunities instantly. From fix-and-flip to ground-up construction, we offer flexible terms and rapid funding to fuel your portfolio growth.",
    image: "/images/client-borrowers.png",
  },
];

function ClientCard({ client }: { client: ClientType }) {
  return (
    <div>
      <div className="relative w-full h-64 overflow-hidden rounded-xl mb-4">
        <Image
          src={client.image}
          alt={client.title}
          fill
          className="object-cover"
        />
      </div>
      <h3 className="text-2xl font-semibold text-black mb-3">
        {client.title}
      </h3>
      <p className="text-base text-[#707070] leading-relaxed mb-4">
        {client.description}
      </p>
      <a
        href="#"
        className="inline-flex items-center gap-1 text-base text-[#0066FF]"
      >
        Learn more
        <ChevronRight className="w-4 h-4" />
      </a>
    </div>
  );
}

export default function WhoWeWorkWithSection() {
  return (
    <section className="w-full bg-white py-20 px-20">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-16">
          <div className="mb-6">
            <AccentPill />
          </div>
          <div className="grid grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-xs font-semibold uppercase text-black tracking-wide mb-8">
                OUR CLIENTS
              </p>
              <h2 className="text-[48px] font-medium leading-[1.2] tracking-[-0.02em]">
                Capital for <span className="text-[#0066FF]">every role</span>.
                <br />
                Success for <span className="text-[#0066FF]">every client</span>
                .
              </h2>
            </div>
            <p className="text-base text-[#707070] leading-relaxed pt-14">
              Flatiron is the definitive choice for investors and brokers alike.
              We drive your real estate success through specialized capital,
              expert guidance, and unmatched service. No excuses, just
              results—no matter the challenge.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {clientTypes.map((client) => (
            <ClientCard key={client.id} client={client} />
          ))}
        </div>
      </div>
    </section>
  );
}
