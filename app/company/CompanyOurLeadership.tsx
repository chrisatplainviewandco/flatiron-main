import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import AccentPill from "@/app/components/AccentPill";

const teamMembers = [
  {
    image: "/images/ceo-robert-talas.png",
    alt: "Robert Talas, Co-founder and CEO of Flatiron Realty Capital",
    name: "Robert Talas",
    position: "Co-founder and CEO",
    bio: "Michael and Edward have actively invested in New York City real estate since 2003, building a portfolio of over 1,000 residential units across the five boroughs. Robert brings 20+ years of experience in agency lending and has personally originated more than 4,000 residential mortgages totaling nearly $2 billion in transaction volume.",
    imagePosition: "center 18%",
    imageTransform: "scale-110 translate-y-8",
  },
  {
    image: "/images/michael-ostad.png",
    alt: "Michael Ostad, Co-founder of Flatiron Realty Capital",
    name: "Michael Ostad",
    position: "Co-founder",
    bio: "Michael and Edward have actively invested in New York City real estate since 2003, building a portfolio of over 1,000 residential units across the five boroughs.",
    imagePosition: "center 18%",
    imageTransform: "scale-110 translate-y-8",
  },
  {
    image: "/images/edward-ostad.png",
    alt: "Edward Ostad, Co-founder of Flatiron Realty Capital",
    name: "Edward Ostad",
    position: "Co-founder",
    bio: "Our executive team includes seasoned professionals in asset management, finance, technology, and law—all working together to deliver exceptional service and customized solutions for every client.",
    imagePosition: "center 18%",
    imageTransform: "scale-105 translate-y-3",
  },
];

export default function CompanyOurLeadership() {
  return (
    <Section paddingY="lg">
      <Container>
        {/* Top: Eyebrow + Headline + Description */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-12 lg:mb-16">
          <div>
            <AccentPill eyebrow="OUR LEADERSHIP" />
            <h2 className="text-display-md text-neutral-black">
              Experience that <span className="text-primary-blue">executes</span>.
            </h2>
          </div>
          <p className="text-body-lg text-neutral-gray-600 leading-relaxed lg:pt-16">
            Our founders and executive team combine institutional expertise with
            real-world operating experience to deliver consistent results for
            clients.
          </p>
        </div>

        {/* Bottom: 3-column team grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div key={member.name}>
              <div className="relative aspect-square overflow-hidden rounded-2xl mb-6">
                <img
                  src={member.image}
                  alt={member.alt}
                  className={`h-full w-full object-cover ${member.imageTransform}`}
                  style={{ objectPosition: member.imagePosition }}
                />
              </div>
              <h3 className="text-heading-md text-neutral-black mb-1">
                {member.name}
              </h3>
              <p className="text-body-sm text-neutral-gray-600 mb-4">
                {member.position}
              </p>
              <p className="text-body-md text-neutral-gray-600 leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
