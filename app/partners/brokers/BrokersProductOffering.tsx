"use client";

import Image from "next/image";
import { useState } from "react";
import AccentPill from "@/app/components/AccentPill";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

interface LoanSpec {
  label: string;
  value: string;
}

interface ProductCard {
  specs: LoanSpec[];
  image: string;
  imageAlt: string;
}

type ProductType = "fix-flip" | "rental" | "stabilized";

export default function BrokersProductOffering() {
  const [activeTab, setActiveTab] = useState<ProductType>("fix-flip");

  const products: Record<ProductType, ProductCard[]> = {
    "fix-flip": [
      {
        specs: [
          { label: "LEVERAGE", value: "Up to 85% LTV" },
          { label: "REHAB COSTS", value: "100% rehab costs" },
          { label: "TIMELINE", value: "Close in 5 days" },
        ],
        image: "/images/brokers-product-waterfront.png",
        imageAlt: "Waterfront properties",
      },
      {
        specs: [
          { label: "TERM", value: "30-year fixed" },
          { label: "TAX RETURNS", value: "No tax returns" },
          { label: "TIMELINE", value: "Close in 10 days" },
        ],
        image: "/images/brokers-product-cabin.png",
        imageAlt: "Luxury cabin with pool",
      },
      {
        specs: [
          { label: "TERM", value: "12-24 month term" },
          { label: "REPAYMENT", value: "Interest-only" },
          { label: "TIMELINE", value: "Close in 5 days" },
        ],
        image: "/images/brokers-product-modern.png",
        imageAlt: "Modern residential property",
      },
    ],
    rental: [
      {
        specs: [
          { label: "LEVERAGE", value: "Up to 85% LTV" },
          { label: "REHAB COSTS", value: "100% rehab costs" },
          { label: "TIMELINE", value: "Close in 5 days" },
        ],
        image: "/images/brokers-product-waterfront.png",
        imageAlt: "Waterfront properties",
      },
      {
        specs: [
          { label: "TERM", value: "30-year fixed" },
          { label: "TAX RETURNS", value: "No tax returns" },
          { label: "TIMELINE", value: "Close in 10 days" },
        ],
        image: "/images/brokers-product-cabin.png",
        imageAlt: "Luxury cabin with pool",
      },
      {
        specs: [
          { label: "TERM", value: "12-24 month term" },
          { label: "REPAYMENT", value: "Interest-only" },
          { label: "TIMELINE", value: "Close in 5 days" },
        ],
        image: "/images/brokers-product-modern.png",
        imageAlt: "Modern residential property",
      },
    ],
    stabilized: [
      {
        specs: [
          { label: "LEVERAGE", value: "Up to 85% LTV" },
          { label: "REHAB COSTS", value: "100% rehab costs" },
          { label: "TIMELINE", value: "Close in 5 days" },
        ],
        image: "/images/brokers-product-waterfront.png",
        imageAlt: "Waterfront properties",
      },
      {
        specs: [
          { label: "TERM", value: "30-year fixed" },
          { label: "TAX RETURNS", value: "No tax returns" },
          { label: "TIMELINE", value: "Close in 10 days" },
        ],
        image: "/images/brokers-product-cabin.png",
        imageAlt: "Luxury cabin with pool",
      },
      {
        specs: [
          { label: "TERM", value: "12-24 month term" },
          { label: "REPAYMENT", value: "Interest-only" },
          { label: "TIMELINE", value: "Close in 5 days" },
        ],
        image: "/images/brokers-product-modern.png",
        imageAlt: "Modern residential property",
      },
    ],
  };

  return (
    <Section paddingY="lg">
      <Container>
        {/* Header */}
        <AccentPill eyebrow="BY THE NUMBERS" />

        <h2 className="text-display-md text-neutral-black mb-8">
          <span className="text-primary-blue">Expand</span> your product offering.
        </h2>

        {/* Tab Buttons */}
        <div className="flex flex-wrap gap-3 mb-12">
          <button
            onClick={() => setActiveTab("fix-flip")}
            className={`px-5 py-2.5 rounded-full text-sm font-medium uppercase tracking-wide transition-colors ${
              activeTab === "fix-flip"
                ? "bg-primary-dark-blue text-white"
                : "bg-white border border-neutral-gray-700 text-neutral-black hover:bg-neutral-gray-100"
            }`}
          >
            FIX & FLIP
          </button>
          <button
            onClick={() => setActiveTab("rental")}
            className={`px-5 py-2.5 rounded-full text-sm font-medium uppercase tracking-wide transition-colors ${
              activeTab === "rental"
                ? "bg-primary-dark-blue text-white"
                : "bg-white border border-neutral-gray-700 text-neutral-black hover:bg-neutral-gray-100"
            }`}
          >
            RENTAL (DSCR)
          </button>
          <button
            onClick={() => setActiveTab("stabilized")}
            className={`px-5 py-2.5 rounded-full text-sm font-medium uppercase tracking-wide transition-colors ${
              activeTab === "stabilized"
                ? "bg-primary-dark-blue text-white"
                : "bg-white border border-neutral-gray-700 text-neutral-black hover:bg-neutral-gray-100"
            }`}
          >
            STABILIZED BRIDGE
          </button>
        </div>

        {/* Product Cards */}
        <div className="space-y-8">
          {products[activeTab].map((product, index) => (
            <div
              key={index}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start"
            >
              {/* Left - Loan Specifications */}
              <div className="space-y-4">
                {product.specs.map((spec, specIndex) => (
                  <div key={specIndex} className="border-l-4 border-primary-blue pl-6">
                    <p className="text-xs font-semibold text-primary-blue uppercase tracking-wider mb-1">
                      {spec.label}
                    </p>
                    <p className="text-heading-lg font-medium text-neutral-black">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Right - Property Image */}
              <div className="relative w-full aspect-[21/9] rounded-xl overflow-hidden shadow-md">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
