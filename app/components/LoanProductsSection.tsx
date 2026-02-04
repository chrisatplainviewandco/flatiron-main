import Image from "next/image";
import { Check, ChevronRight } from "lucide-react";
import AccentPill from "./AccentPill";

/**
 * Loan product data structure
 * Used to render product cards with images, descriptions, and feature lists
 */
interface LoanProduct {
  id: string;
  title: string;
  description: string;
  features: string[];
  image: string;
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
    <div className="bg-white rounded-xl border border-[#0000001A] shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden">
      {/* Product Image */}
      <div className="relative w-full h-70">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Card Content */}
      <div className="p-6">
        {/* Product Title */}
        <h3 className="text-2xl font-medium text-black mb-3">
          {product.title}
        </h3>

        {/* Description */}
        <p className="text-base text-[#707070] leading-normal mb-6">
          {product.description}
        </p>

        {/* Feature List: checkmark icon + text */}
        <ul className="space-y-3 mb-6">
          {product.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <Check className="w-5 h-5 text-[#0066FF] shrink-0 mt-0.5" />
              <span className="text-base text-black">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA Link */}
        <a
          href="#"
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#0066FF]"
        >
          Learn more
          <ChevronRight className="w-4 h-4" />
        </a>
      </div>
    </div>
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
    <section className="w-full py-20">
      <div className="max-w-360 mx-auto px-20">
        {/* Section Header */}
        <div className="mb-16">
          {/* Visual accent element */}
          <div className="mb-10">
            <AccentPill />
          </div>

          {/* Section Label: "OUR SOLUTIONS" */}
          <p className="text-xs font-medium uppercase text-black tracking-wide mb-8">
            OUR SOLUTIONS
          </p>

          {/* Section Headline */}
          <div className="mb-6">
            <h2 className="text-[48px] font-medium leading-[1.2] tracking-[-0.02em] mb-6">
              The <span className="text-[#0066FF]">right loan</span> for the{" "}
              <span className="text-[#0066FF]">right strategy</span>.
            </h2>
          </div>

          {/* Description + CTA Button */}
          <div className="flex justify-between items-center">
            <p className="text-base text-[#707070] leading-normal max-w-200">
              Whether you're flipping homes, building from the ground up, or
              bridging to your next opportunity, we provide flexible financing
              tailored to real estate investors and developers.
            </p>
            <button className="px-8 py-3 bg-[#0050E6] text-white text-sm font-semibold uppercase rounded-full whitespace-nowrap">
              BOOK A CALL
            </button>
          </div>
        </div>

        {/* Product Grid: 2 columns × 2 rows */}
        <div className="grid grid-cols-2 gap-6">
          {loanProducts.map((product) => (
            <LoanProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
