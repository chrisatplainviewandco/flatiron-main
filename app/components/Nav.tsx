"use client";

import { useState, useEffect } from "react";
import Logo from "./Logo";
import { ChevronDown } from "lucide-react";

/**
 * Fixed navigation bar with scroll-aware styling
 * - Initially transparent (shows over hero video background)
 * - Becomes opaque white when scrolled past 50px
 * - Logo color and text color adapt based on scroll state
 * - Includes: Logo, Menu Items, Login + Get Rate CTAs
 */
export default function Nav() {
  // Track scroll position to toggle nav styling
  const [isScrolled, setIsScrolled] = useState(false);

  // Detect when user scrolls past 50px and update nav appearance
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Primary menu navigation items with dropdowns
  const menuItems = [
    "Loan Programs",
    "For Partners",
    "Portfolio",
    "Resources",
    "Company",
    "Contact",
  ];

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${
          isScrolled
            ? "bg-white/90 backdrop-blur-xl shadow-md border-b border-gray-200 py-3"
            : "bg-transparent py-4"
        }
      `}
      style={{ willChange: "background-color, backdrop-filter, box-shadow" }}
    >
      <div className="max-w-360 mx-auto px-20">
        <div className="flex items-center justify-between">
          {/* Logo: Changes from white to black based on scroll state */}
          <Logo variant={isScrolled ? "black" : "white"} />

          {/* Navigation Menu: Links with dropdown indicators */}
          <div className="flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className={`
                text-base font-normal leading-normal tracking-[-0.02em]
                flex items-center gap-1 hover:opacity-80 transition-all duration-300
                ${isScrolled ? "text-black" : "text-white"}
              `}
              >
                {item}
                <ChevronDown className="w-4 h-4" />
              </a>
            ))}
          </div>

          {/* Action Buttons: Primary (Login) + Secondary (Get Rate quote) */}
          <div className="flex items-center gap-4">
            {/* Primary CTA: Login button (solid blue) */}
            <a
              href="#login"
              className="px-6 py-2.5 bg-[#0050E6] text-white text-sm font-bold rounded-full hover:bg-[#0040B8] transition-colors tracking-wide"
            >
              LOGIN
            </a>
            {/* Secondary CTA: Get Rate (frosted glass effect, adapts to scroll state) */}
            <a
              href="#get-rate"
              className={`
              px-6 py-2.5 border-2 text-sm font-bold rounded-full
              backdrop-blur-xl backdrop-saturate-150 backdrop-brightness-110
              shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-300 tracking-wide
              ${
                isScrolled
                  ? "border-black/20 text-black bg-white/20 hover:bg-white/30"
                  : "border-white/60 text-white bg-white/10 hover:bg-white/20"
              }
            `}
            >
              GET A RATE
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
