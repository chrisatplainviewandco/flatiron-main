"use client";

import { useState, useEffect, useRef } from "react";
import Section from "./shared/Section";
import Container from "./shared/Container";
import { useCountUp } from "../hooks/useCountUp";

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

const statConfigs = [
  { end: 1900, prefix: "", suffix: "+", decimals: 0, label: "Transactions" },
  { end: 1.5, prefix: "$", suffix: "B+", decimals: 1, label: "Capital Deployed" },
  { end: 100, prefix: "", suffix: "%", decimals: 0, label: "Satisfaction Rating" },
  { end: 1000, prefix: "", suffix: "+", decimals: 0, label: "Investors Supported" },
];

/**
 * Social proof section displaying key metrics with count-up animation
 */
export default function StatsSection() {
  const [start, setStart] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const value1 = useCountUp({ end: 1900, duration: 2000, decimals: 0, start, easing: easeOutQuart });
  const value2 = useCountUp({ end: 1.5, duration: 2000, decimals: 1, start, easing: easeOutQuart });
  const value3 = useCountUp({ end: 100, duration: 2000, decimals: 0, start, easing: easeOutQuart });
  const value4 = useCountUp({ end: 1000, duration: 2000, decimals: 0, start, easing: easeOutQuart });

  const values = [value1, value2, value3, value4];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setStart(true);
      },
      { threshold: 0.2, rootMargin: "0px 0px -50px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef}>
      <Section paddingY="none" className="py-14">
        <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {statConfigs.map((stat, index) => {
            const displayValue = values[index].toLocaleString();

            return (
              <div key={index} className="text-left">
                <div className="text-display-lg font-normal text-primary-blue">
                  {stat.prefix}
                  {displayValue}
                  {stat.suffix}
                </div>
                <div className="text-display-sm text-neutral-gray-900 mt-2">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
        </Container>
      </Section>
    </div>
  );
}
