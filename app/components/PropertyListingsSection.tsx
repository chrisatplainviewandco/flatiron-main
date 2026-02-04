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
  address: string;
  cityState: string;
  details: string;
}

const properties: Property[] = [
  {
    id: "1",
    image: "/images/property-1.jpg",
    tags: ["FIX & FLIP", "5-DAY CLOSE", "$10M"],
    location: "LAGUNA BEACH",
    price: "$12,900,000",
    address: "2 West Water Street, Residence B",
    cityState: "Sag Harbor, NY 11101",
    details: "4 Levels | 11,723 SF | 250 Frontage | 8 beds | 9F/1H baths",
  },
  {
    id: "2",
    image: "/images/property-2.png",
    tags: ["GROUND-UP", "$5M", "7-DAY CLOSE"],
    location: "TURKS & CAICOS",
    price: "$18,900,000",
    address: "2 West Water Street, Residence B",
    cityState: "Sag Harbor, NY 11101",
    details: "4 Levels | 11,723 SF | 250 Frontage | 8 beds | 9F/1H baths",
  },
  {
    id: "3",
    image: "/images/property-3.jpg",
    tags: ["RENNOVATION", "$20M", "5-DAY CLOSE"],
    location: "UPPER WEST SIDE",
    price: "$2,750,000",
    address: "2 West Water Street, Residence B",
    cityState: "Sag Harbor, NY 11101",
    details: "4 Levels | 11,723 SF | 250 Frontage | 8 beds | 9F/1H baths",
  },
  {
    id: "4",
    image: "/images/property-4.jpg",
    tags: ["FIX & FLIP", "$2M"],
    location: "LONG ISLAND SOUND",
    price: "$1,900,000",
    address: "2 West Water Street, Residence B",
    cityState: "Sag Harbor, NY 11101",
    details: "4 Levels | 11,723 SF | 250 Frontage | 8 beds | 9F/1H baths",
  },
];

function PropertyCard({ property }: { property: Property }) {
  return (
    <div className="shrink-0 w-92.5border overflow-hidden">
      {/* Image with Tags */}
      <div className="relative h-52.5">
        <Image
          src={property.image}
          alt={property.location}
          fill
          className="object-cover border-8 overflow-hidden"
        />
        {/* Tags */}
        <div className="absolute bottom-3 left-3 flex gap-2">
          {property.tags.map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1.5 bg-[#1a1a1a]/90 text-white text-[10px] font-semibold uppercase rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-xs font-semibold uppercase text-[#707070] tracking-wide mb-2">
          {property.location}
        </p>
        <p className="text-2xl font-bold text-black mb-2">{property.price}</p>
        <p className="text-base font-medium text-black mb-1">
          {property.address}
        </p>
        <p className="text-base text-black mb-2">{property.cityState}</p>
        <p className="text-sm text-[#707070] mb-4">{property.details}</p>
        <a
          href="#"
          className="inline-flex items-center justify-center gap-1 w-[129px] h-6 text-base font-semibold text-[#0066FF] rounded-full"
        >
          VIEW DETAILS
          <ChevronRight className="w-4 h-4" />
        </a>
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
    <section className="w-full py-20 bg-[#F5F5F5]">
      {/* Header - contained */}
      <div className="max-w-360 mx-auto px-20 mb-12">
        <div className="mb-6">
          <AccentPill />
        </div>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase text-black tracking-wide mb-6">
              RECENTLY FUNDED
            </p>
            <h2 className="text-[48px] font-medium leading-[1.2] tracking-[-0.02em] mb-4">
              Proven successes,{" "}
              <span className="text-[#0066FF]">time and time again.</span>
            </h2>
            <p className="text-base text-[#707070] leading-relaxed max-w-2xl">
              We apply a structured, high-volume investor outreach process
              designed for best results. Here&apos;s how we turn investor
              interest into capital raised.
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-3 mt-12">
            <button
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-full border border-[#E5E5E5] bg-white flex items-center justify-center hover:bg-[#0066FF] hover:border-[#0066FF] hover:text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-full border border-[#E5E5E5] bg-white flex items-center justify-center hover:bg-[#0066FF] hover:border-[#0066FF] hover:text-white transition-colors"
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
          className="flex gap-6 overflow-x-auto scroll-smooth pb-4"
          style={{
            paddingLeft: "max(80px, calc((100vw - 1440px) / 2 + 80px))",
            paddingRight: "max(80px, calc((100vw - 1440px) / 2 + 80px))",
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
