import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import AccentPill from "@/app/components/AccentPill";

interface TeamMember {
  image: string;
  alt: string;
  name: string;
  position: string;
}

const teamMembers: TeamMember[] = [
  {
    image: "/images/ceo-robert-talas.png",
    alt: "Robert Talas, Co-founder and CEO of Flatiron Realty Capital",
    name: "Robert Talas",
    position: "Co-founder and CEO",
  },
  {
    image: "/images/michael-ostad.png",
    alt: "Michael Ostad, Co-founder of Flatiron Realty Capital",
    name: "Michael Ostad",
    position: "Co-founder",
  },
  {
    image: "/images/edward-ostad.png",
    alt: "Edward Ostad, Co-founder of Flatiron Realty Capital",
    name: "Edward Ostad",
    position: "Co-founder",
  },
];

export default function CompanyOurLeadership() {
  return (
    <Section paddingY="lg">
      <Container>
        {/* Top: Eyebrow + Headline + Description */}
        <div className="flex flex-col gap-8 mb-12 lg:mb-8">
          <AccentPill eyebrow="OUR LEADERSHIP" />
          <h2 className="text-display-lg text-neutral-black">
            Experience that{" "}
            <span className="text-primary-blue">executes</span>.
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <p className="text-body-2xl text-neutral-gray-700">
              Our founders and executive team combine institutional expertise
              with real-world operating experience to deliver consistent results
              for clients.
            </p>
            <p className="text-body-2xl text-neutral-gray-700">
              Together, they bring decades of leadership across asset
              management, finance, technology, and law—ensuring every deal is
              backed by deep domain knowledge.
            </p>
          </div>
        </div>

        {/* Team grid: 3-column photos + names */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {teamMembers.map((member) => (
            <div key={member.name}>
              <div className="relative aspect-square overflow-hidden rounded-2xl mb-6">
                <img
                  src={member.image}
                  alt={member.alt}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <h3 className="text-heading-md text-neutral-black mb-1">
                {member.name}
              </h3>
              <p className="text-body-sm text-neutral-gray-700">
                {member.position}
              </p>
            </div>
          ))}
        </div>

        {/* 2-column bio text */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <p className="text-body-2xl text-neutral-gray-700">
            Michael and Edward have actively invested in New York City real
            estate since 2003, building a portfolio of over 1,000 residential
            units across the five boroughs. Robert brings 20+ years of
            experience in agency lending and has personally originated more than
            4,000 residential mortgages totaling nearly $2 billion in
            transaction volume.
          </p>
          <p className="text-body-2xl text-neutral-gray-700">
            Our executive team includes seasoned professionals in asset
            management, finance, technology, and law—all working together to
            deliver exceptional service and customized solutions for every
            client.
          </p>
        </div>
      </Container>
    </Section>
  );
}
