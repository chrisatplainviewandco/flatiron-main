"use client";

import { useState, useEffect } from "react";
import Logo from "./Logo";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import Button from "./shared/Button";

/**
 * Fixed navigation bar with scroll-aware styling
 * - Initially transparent (shows over hero video background)
 * - Becomes opaque white when scrolled past 50px
 * - Logo color and text color adapt based on scroll state
 * - Includes: Logo, Menu Items, Login + Get Rate CTAs
 */
// Scroll threshold for nav styling transition (px)
const SCROLL_THRESHOLD = 50;

export default function Nav() {
  // Track scroll position to toggle nav styling
  const [isScrolled, setIsScrolled] = useState(false);
  // Track mobile menu open/close state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Detect when user scrolls past threshold and update nav appearance
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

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
    <>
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
        <div className="max-w-container-max mx-auto px-4 md:px-8 lg:px-6 xl:px-10 2xl:px-20">
          <div className="flex items-center justify-between">
            {/* Logo: Changes from white to black based on scroll state */}
            <Logo className="shrink-0" variant={isScrolled ? "black" : "white"} />

            {/* Desktop Navigation Menu: Links with dropdown indicators */}
            <div className="hidden lg:flex shrink-0 items-center gap-3 xl:gap-5 2xl:gap-8">
              {menuItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className={`
                  text-body-sm xl:text-body-md font-normal leading-normal tracking-[-0.02em]
                  flex items-center gap-0.5 xl:gap-1 whitespace-nowrap hover:opacity-80 transition-all duration-300
                  ${isScrolled ? "text-neutral-black" : "text-neutral-white"}
                `}
                >
                  {item}
                  <ChevronDown className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
                </a>
              ))}
            </div>

            {/* Desktop Action Buttons: Primary (Login) + Secondary (Get Rate quote) */}
            <div className="hidden lg:flex shrink-0 items-center gap-2 xl:gap-4">
              {/* Primary CTA: Login button (solid blue) */}
              <Button
                variant="primary"
                size="sm"
                href="#login"
                className="px-3 xl:px-4 font-bold tracking-wide"
              >
                LOGIN
              </Button>
              {/* Secondary CTA: Get Rate (frosted glass effect, adapts to scroll state) */}
              <a
                href="#get-rate"
                className={`
                px-4 xl:px-6 py-2.5 border-2 text-body-sm font-bold rounded-full whitespace-nowrap
                backdrop-blur-xl backdrop-saturate-150 backdrop-brightness-110
                shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-300 tracking-wide
                ${
                  isScrolled
                    ? "border-black/20 text-neutral-black bg-white/20 hover:bg-white/30"
                    : "border-white/60 text-neutral-white bg-white/10 hover:bg-white/20"
                }
              `}
              >
                GET A RATE
              </a>
            </div>

            {/* Mobile Hamburger Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className={`
                block lg:hidden p-2.5 transition-colors duration-300
                ${isScrolled ? "text-neutral-black" : "text-neutral-white"}
              `}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Backdrop */}
      <div
        className={`
          fixed inset-0 z-40 bg-neutral-black/55 backdrop-blur-sm lg:hidden transition-opacity duration-300 ease-in-out
          ${isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-label="Close menu"
      />

      {/* Mobile Menu Drawer (glassmorphism panel, slide-in from right) */}
      <div
        className={`
          fixed top-0 right-0 bottom-0 z-50 w-[84%] max-w-[360px] bg-linear-to-b from-navy-950 to-navy-900
          transform transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden
          ${
            isMobileMenuOpen
              ? "translate-x-0 opacity-100 shadow-[-12px_0_32px_rgba(3,10,51,0.45)]"
              : "translate-x-full opacity-0 pointer-events-none shadow-none"
          }
        `}
      >
        <div className="flex h-full flex-col">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between px-5 py-6 md:px-8">
            <div className="space-y-1">
              <p className="text-eyebrow text-neutral-white/60">Menu</p>
              <Logo variant="white" />
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-white/[0.08] text-neutral-white transition-all duration-300 hover:bg-neutral-white/[0.14]"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Menu Items */}
          <div className="flex-1 overflow-y-auto px-5 pb-6 md:px-8">
            <nav className="flex flex-col gap-1">
              {menuItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="group flex items-center justify-between rounded-xl px-3 py-3 text-body-lg font-medium tracking-[-0.01em] text-neutral-white transition-all duration-300 hover:bg-neutral-white/[0.07] active:bg-neutral-white/[0.12]"
                >
                  <span>{item}</span>
                  <ChevronRight className="h-4 w-4 text-neutral-white/35 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-neutral-white/70" />
                </a>
              ))}
            </nav>
          </div>

          {/* Mobile Menu CTAs */}
          <div className="px-5 pb-7 pt-4 md:px-8">
            <Button
              variant="primary"
              size="md"
              href="#login"
              className="w-full font-bold tracking-wide"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              LOGIN
            </Button>
            <a
              href="#get-rate"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-3 block w-full rounded-full border border-neutral-white/35 px-6 py-3 text-center text-body-sm font-bold tracking-wide text-neutral-white transition-all duration-300 hover:border-neutral-white/55 hover:bg-neutral-white/[0.08]"
            >
              GET A RATE
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
