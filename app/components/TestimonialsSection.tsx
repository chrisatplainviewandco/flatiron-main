"use client";

import { Star } from "lucide-react";
import AccentPill from "./AccentPill";

interface Testimonial {
  id: string;
  quote: string;
  name: string;
  avatar: string;
  isCompany?: boolean;
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  const bgColor = index % 2 === 0 ? "bg-white" : "bg-[#e9ecf2]";

  return (
    <div
      className={`shrink-0 w-95 rounded-2xl shadow-sm p-8 border border-[#E5E5E5] ${bgColor} flex flex-col`}
    >
      {/* 5 Blue Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-5 h-5 text-[#0066FF] fill-[#0066FF]" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-base leading-normal tracking-[-0.02em] mb-6">
        {testimonial.quote}
      </p>

      {/* Profile */}
      <div className="flex items-center gap-4 mt-auto">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-14 h-14 rounded-full object-cover"
        />
        <span className="font-semibold text-black">{testimonial.name}</span>
      </div>
    </div>
  );
}

const row1Testimonials: Testimonial[] = [
  {
    id: "nest-builders",
    quote:
      "Joseph Talas was amazing to work with. As he said to me in the beginning of the process: If he's up, he's working. This couldn't be more true. The response and ease of the transaction was incredible and unlike any other lender we've previously worked with.",
    name: "Nest Builders LLC",
    avatar:
      "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
    isCompany: true,
  },
  {
    id: "alexa-m",
    quote:
      "I must say on my first transaction ever I was very impressed by there speed and certainty of execution. They stuck by their caption on their page and we're the fastest closing lenders I've ever dealt with throughout the country.",
    name: "Alexa M.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
  },
  {
    id: "katy-o",
    quote:
      "As a real estate broker and real estate investor working for years with other private and conventional lenders, Flatiron and its team exceed the good and quality of service including communication.",
    name: "Katy O.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
  },
  {
    id: "bb-reviews-1",
    quote:
      "Highly professional. Oscar made the process very easy and stress free. Fast transaction and closed on time with no issues or delays. Most important, he cares about his clients and have been transparent since day 1.",
    name: "BB Reviews",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
  },
];

const row2Testimonials: Testimonial[] = [
  {
    id: "bb-reviews-2",
    quote:
      "Highly professional. Oscar made the process very easy and stress free. Fast transaction and closed on time with no issues or delays. Most important, he cares about his clients and have been transparent since day 1.",
    name: "BB Reviews",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
  },
  {
    id: "rajesh-b",
    quote:
      "Despite the short timelines, they delivered flexible loans with better terms than competitors. We appreciate how Flatiron takes the time to truly understand each deal and provide financing even when traditional banks decline.",
    name: "Rajesh B.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
  },
  {
    id: "katy-o-2",
    quote:
      "As a real estate broker and real estate investor working for years with other private and conventional lenders, Flatiron and its team exceed the good and quality of service including communication.",
    name: "Katy O.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
  },
  {
    id: "alexa-m-2",
    quote:
      "They stuck by there caption on their page and we're the fastest closing lenders I've ever dealt with throughout the country.",
    name: "Alexa M.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-24">
      {/* Section Header - Contained */}
      <div className="max-w-360 mx-auto px-20 mb-12">
        <div className="mb-4">
          <AccentPill />
        </div>

        <p className="text-xs font-semibold uppercase text-black tracking-wide mb-6">
          OUR REVIEWS
        </p>

        {/* Heading */}
        <h2 className="text-5xl font-semibold text-black mb-6">
          What our <span className="text-[#0066FF]">clients are saying.</span>
        </h2>

        {/* Subtitle */}
        <p className="text-lg text-[#707070] max-w-2xl">
          Trusted by companies around the world. See what our clients have to
          say about working with Flatiron Real Estate.
        </p>
      </div>

      {/* Auto-Scrolling Rows - Full Width with Edge Fade */}
      <div className="w-full overflow-hidden relative">
        {/* Left Edge Fade */}
        <div className="absolute left-0 top-0 bottom-0 w-50 bg-linear-to-r from-white to-transparent z-10 pointer-events-none"></div>

        {/* Right Edge Fade */}
        <div className="absolute right-0 top-0 bottom-0 w-50 bg-linear-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <div className="flex flex-col gap-6 py-6">
          {/* Row 1 - Scrolls Left */}
          <div className="flex gap-6 animate-scroll-left">
            {[...row1Testimonials, ...row1Testimonials].map(
              (testimonial, i) => (
                <TestimonialCard
                  key={`${testimonial.id}-${i}`}
                  testimonial={testimonial}
                  index={i}
                />
              ),
            )}
          </div>

          {/* Row 2 - Scrolls Right */}
          <div className="flex gap-6 animate-scroll-right">
            {[...row2Testimonials, ...row2Testimonials].map(
              (testimonial, i) => (
                <TestimonialCard
                  key={`${testimonial.id}-${i}`}
                  testimonial={testimonial}
                  index={i}
                />
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
