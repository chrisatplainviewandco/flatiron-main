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
    <div className="shrink-0 w-[400px] h-[535px] flex flex-col gap-8">
      {/* Image */}
      <div className="relative h-64 rounded-2xl overflow-hidden">
        <Image
          src={property.image}
          alt={property.location}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-4">
        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {property.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-[10px] font-semibold uppercase text-neutral-black border border-neutral-gray-900 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        {/* Text details */}
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-neutral-gray-900">
            {property.location}
          </p>
          <p className="text-heading-lg text-neutral-black">{property.price}</p>
          <div>
            <p className="text-body-md text-neutral-gray-700">
              {property.address}
            </p>
            <p className="text-body-base text-neutral-gray-700">
              {property.cityState}
            </p>
          </div>
          <p className="text-body-xs text-neutral-gray-700">
            {property.details}
          </p>
        </div>
      </div>
      {/* CTA */}
      <a
        href="#"
        className="inline-flex items-center gap-1 text-base font-semibold tracking-[-0.02em] text-primary-dark-blue"
      >
        VIEW DETAILS
        <ChevronRight className="w-4 h-4" />
      </a>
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
    <section className="w-full py-12 lg:py-24">
      {/* Header - contained */}
      <div className="max-w-360 mx-auto px-4 md:px-8 lg:px-20 mb-8">
        <AccentPill eyebrow="RECENTLY FUNDED" />
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-8">
          <div className="max-w-6xl">
            <h2 className="text-display-lg mb-4">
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
