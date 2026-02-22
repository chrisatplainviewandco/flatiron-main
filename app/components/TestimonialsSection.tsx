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
  const bgColor = index % 2 === 0 ? "bg-card-bg" : "bg-accent-lighter-blue";

  return (
    <div
      className={`shrink-0 w-[400px] rounded-2xl shadow-sm p-8 border border-overlay-light ${bgColor} flex flex-col`}
    >
      {/* 5 Blue Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className="w-4 h-4 text-star-blue fill-star-blue"
          />
        ))}
      </div>

      {/* Quote */}
      <p className="text-body-md leading-normal tracking-[-0.02em] mb-6">
        {testimonial.quote}
      </p>

      {/* Profile */}
      <div className="flex items-center gap-4 mt-auto">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-20 h-20 rounded-full object-cover"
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
    avatar: "/images/testimonial-nest-builders.png",
    isCompany: true,
  },
  {
    id: "alexa-m",
    quote:
      "I must say on my first transaction ever I was very impressed by there speed and certainty of execution. They stuck by their caption on their page and we're the fastest closing lenders I've ever dealt with throughout the country.",
    name: "Alexa M.",
    avatar: "/images/testimonial-alexam.png",
  },
  {
    id: "katy-o",
    quote:
      "As a real estate broker and real estate investor working for years with other private and conventional lenders, Flatiron and its team exceed the good and quality of service including communication.",
    name: "Katy O.",
    avatar: "/images/testimonial-katyo.png",
  },
  {
    id: "bb-reviews-1",
    quote:
      "Highly professional. Oscar made the process very easy and stress free. Fast transaction and closed on time with no issues or delays. Most important, he cares about his clients and have been transparent since day 1.",
    name: "BB Reviews",
    avatar: "/images/testimonial-bbreviews.png",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-12 lg:py-20">
      {/* Section Header - Contained */}
      <div className="max-w-container-max mx-auto px-4 md:px-8 lg:px-20 mb-10 lg:mb-12">
        <AccentPill eyebrow="OUR REVIEWS" />

        {/* Heading */}
        <h2 className="text-display-md text-neutral-black mb-6">
          What our{" "}
          <span className="text-primary-blue">clients are saying.</span>
        </h2>

        {/* Subtitle */}
        <p className="text-body-lg text-neutral-gray-700 max-w-2xl">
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

        <div className="flex flex-col py-6">
          {/* Single row - Scrolls Left */}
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
        </div>
      </div>
    </section>
  );
}
