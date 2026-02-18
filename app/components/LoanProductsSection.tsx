import Image from "next/image";
import { Check } from "lucide-react";
import Section from "./shared/Section";
import Container from "./shared/Container";
import SectionHeader from "./shared/SectionHeader";
import Button from "./shared/Button";
import Card from "./shared/Card";
import CTALink from "./shared/CTALink";
import Grid from "./shared/Grid";

/**
 * Loan product data structure
 */
interface LoanProduct {
  id: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  href: string;
}

/**
 * Available loan products displayed in grid
 * Each product has distinct financing purpose and use case
 */
const loanProducts: LoanProduct[] = [
  {
    id: "fix-and-flip",
    title: "Fix & Flip",
    description:
      "Short-term financing for investors renovating and reselling residential properties. Loans move fast and can cover both acquisition and rehab costs, helping clients complete improvements quickly and maximize resale value.",
    features: [
      "$100K-$10M Loans",
      "1-4 unit properties",
      "Close within 5 days*",
    ],
    image: "/images/loan-fix-flip.jpg",
    href: "/products/fix-and-flips",
  },
  {
    id: "ground-up-construction",
    title: "Ground-Up Construction",
    description:
      "Financing for new builds from land through vertical construction. Ideal for residential and small commercial developers who need structured draws, clear timelines, and reliable capital to take projects from concept to completion.",
    features: [
      "$100K-$10M Loans",
      "1-4 unit properties",
      "Land purchases or knockdowns",
    ],
    image: "/images/loan-construction.jpg",
    href: "#",
  },
  {
    id: "land-purchase",
    title: "Land Purchase",
    description:
      "Capital for acquiring undeveloped or lightly improved land. Useful for land banking, entitlement work, rezoning, or prepping a site for future development. Helps investors secure strategic parcels early in the process.",
    features: [
      "$100K-$10M Loans",
      "1-4 unit properties",
      "Close within 5 days*",
    ],
    image: "/images/loan-land.jpg",
    href: "#",
  },
  {
    id: "stabilized-bridge",
    title: "Stabilized Bridge",
    description:
      "Short-term funding for income-producing properties that are already leased and generating cash flow. Provides quick liquidity for refinancing, improvements, or new opportunities without the delays of traditional bank loans.",
    features: [
      "$100K-$10M Loans",
      "Minimal documentation required",
      "Short term loans on cash flowing properties",
    ],
    image: "/images/loan-bridge.jpg",
    href: "/products/stabilized-bridge",
  },
];

/**
 * Individual loan product card component
 * - Product image with fallback
 * - Title, description, and bullet-point features
 * - "Learn more" CTA link
 */
function LoanProductCard({ product }: { product: LoanProduct }) {
  return (
    <Card
      padding="none"
      className="overflow-hidden bg-card-bg border border-overlay-light border-t-0 rounded-2xl"
    >
      {/* Product Image */}
      <div className="relative w-full h-64">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover rounded-t-2xl"
        />
      </div>

      {/* Card Content */}
      <div className="flex flex-col p-8 gap-2 md:h-[374px]">
        {/* Product Title */}
        <h3 className="text-display-sm text-neutral-black">{product.title}</h3>

        {/* Description */}
        <p className="text-body-base text-neutral-gray-700 mt-2">
          {product.description}
        </p>

        {/* Feature List: checkmark icon + text */}
        <ul className="flex flex-col gap-1 mt-2">
          {product.features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2">
              <Check
                className="w-6 h-6 text-primary-blue shrink-0"
                strokeWidth={2}
              />
              <span className="text-body-base text-neutral-gray-700">
                {feature}
              </span>
            </li>
          ))}
        </ul>

        {/* Spacer */}
        <div className="flex-1" />

        {/* CTA Link */}
        <CTALink
          href={product.href}
          className="font-semibold text-primary-dark-blue gap-1"
        >
          Learn more
        </CTALink>
      </div>
    </Card>
  );
}

/**
 * Loan products showcase section
 * - Section header with brand accent, label, headline, and CTA
 * - 2-column grid of loan product cards
 * - Drives conversion via "Book a Call" button
 */
export default function LoanProductsSection() {
  return (
    <Section paddingY="lg">
      <Container>
        {/* Section Header */}
        <div className="mb-8">
          <SectionHeader
            eyebrow="OUR SOLUTIONS"
            heading="The right loan for the right strategy."
            highlightWords={["right loan", "right strategy"]}
          />

          {/* Description + CTA Button */}
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end mt-6 gap-6">
            <p className="text-body-md text-neutral-gray-700 leading-normal max-w-3xl">
              Whether you are executing multiple fix-and-flip projects, managing
              infill developments, or growing a rental portfolio for long-term
              wealth, Flatiron has the answer. We provide specialized loan
              programs designed specifically to help you achieve your investment
              targets.
            </p>
            <Button
              variant="primary"
              size="md"
              className="uppercase whitespace-nowrap"
            >
              BOOK A CALL
            </Button>
          </div>
        </div>

        {/* Product Grid: 2 columns × 2 rows */}
        <Grid columns={2} gap="md">
          {loanProducts.map((product) => (
            <LoanProductCard key={product.id} product={product} />
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
