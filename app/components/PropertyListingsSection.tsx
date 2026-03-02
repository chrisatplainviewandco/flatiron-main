"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AccentPill from "./AccentPill";

interface Property {
  id: string;
  image: string;
  tags: string[];
  location: string;
  price: string;
  arv: string;
  address: string;
  cityState: string;
  details: string;
}

const properties: Property[] = [
  {
    id: "1",
    image: "/images/property-1.png",
    tags: ["GROUND-UP"],
    location: "HAMPTONS",
    price: "$12,500,000",
    arv: "$24,000,000",
    address: "2 West Water Street, Residence B",
    cityState: "Water Mill, NY",
    details: "",
  },
  {
    id: "2",
    image: "/images/property-2.png",
    tags: ["LOAN"],
    location: "HAMPTONS",
    price: "$4,000,000",
    arv: "$16,000,000",
    address: "2 West Water Street, Residence B",
    cityState: "East Hampton, NY",
    details: "",
  },
  {
    id: "3",
    image: "/images/property-3.png",
    tags: ["LOAN"],
    location: "MIAMI",
    price: "$12,000,000",
    arv: "$21,000,000",
    address: "2 West Water Street, Residence B",
    cityState: "Miami Beach, FL",
    details: "",
  },
  {
    id: "4",
    image: "/images/property-4.png",
    tags: ["LOAN"],
    location: "MIAMI",
    price: "$10,000,000",
    arv: "$28,000,000",
    address: "2 West Water Street, Residence B",
    cityState: "Miami, FL",
    details: "",
  },
  {
    id: "5",
    image: "/images/property-5.png",
    tags: ["LOAN"],
    location: "MIAMI",
    price: "$5,000,000",
    arv: "$13,400,000",
    address: "3536 Douglas Rd",
    cityState: "Miami, FL",
    details: "",
  },
  {
    id: "6",
    image: "/images/property-6.png",
    tags: ["LOAN"],
    location: "GREENWICH",
    price: "$4,800,000",
    arv: "$9,400,000",
    address: "6 Mohawk Ln",
    cityState: "Greenwich, CT",
    details: "",
  },
  {
    id: "7",
    image: "/images/property-7.png",
    tags: ["GROUND-UP"],
    location: "ENGLEWOOD",
    price: "$5,000,000",
    arv: "$8,700,000",
    address: "388 Morrow Rd",
    cityState: "Englewood, NJ",
    details: "",
  },
];

function PropertyCard({ property }: { property: Property }) {
  return (
    <div className="shrink-0 w-80 md:w-92.5 overflow-hidden">
      {/* Image with Tags */}
      <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
        <Image
          src={property.image}
          alt={property.location}
          fill
          className="object-cover rounded-lg"
        />
      </div>

      {/* Content */}
      <div className="mt-8">
        {/* Tags Pills*/}
        <div className="flex gap-1 mb-3">
          {property.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-eyebrow text-neutral-black border border-neutral-gray-900 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="text-body-sm font-medium text-neutral-gray-900 mb-2">
          {property.cityState}
        </p>
        <p className="text-display-sm text-neutral-black mb-2">{property.price}</p>
        <p className="text-body-sm text-neutral-gray-600 mb-2">
          After Completion Value: {property.arv}
        </p>
        {property.details ? (
          <p className="text-body-sm text-neutral-gray-700 mb-4">{property.details}</p>
        ) : null}
      </div>
    </div>
  );
}

export default function PropertyListingsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 394; // card width (370) + gap (24)
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="w-full py-12 lg:py-20">
      {/* Header - contained */}
      <div className="max-w-360 mx-auto px-4 md:px-8 lg:px-20 mb-12">
        <AccentPill eyebrow="RECENTLY FUNDED" />
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-8">
          <div className="max-w-2xl">
            <h2 className="text-display-md mb-4">
              Proven successes,{" "}
              <span className="text-primary-blue">time and time again.</span>
            </h2>
            <p className="text-body-md text-neutral-gray-700 leading-relaxed max-w-2xl">
              We apply a structured, high-volume investor outreach process
              designed for best results. Here&apos;s how we turn investor
              interest into capital raised.
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-3 shrink-0 lg:mt-12">
            <button
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-full border border-neutral-gray-200 bg-white flex items-center justify-center hover:bg-primary-blue hover:border-primary-blue hover:text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-full border border-neutral-gray-200 bg-white flex items-center justify-center hover:bg-primary-blue hover:border-primary-blue hover:text-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Carousel - full width with content-aligned padding */}
      <div className="w-full overflow-hidden">
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scroll-smooth pb-4 pl-4 md:pl-8 pr-4 md:pr-8 lg:[padding-left:max(80px,calc((100vw-1440px)/2+80px))] lg:[padding-right:max(80px,calc((100vw-1440px)/2+80px))]"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {properties.map((property) => (
            <div key={property.id} className="shrink-0">
              <PropertyCard property={property} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
