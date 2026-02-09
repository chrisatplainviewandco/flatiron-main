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
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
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
        <div className="max-w-360 mx-auto px-4 md:px-8 lg:px-20">
          <div className="flex items-center justify-between">
            {/* Logo: Changes from white to black based on scroll state */}
            <Logo variant={isScrolled ? "black" : "white"} />

            {/* Desktop Navigation Menu: Links with dropdown indicators */}
            <div className="hidden lg:flex items-center gap-8">
              {menuItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className={`
                  text-base font-normal leading-normal tracking-[-0.02em]
                  flex items-center gap-1 hover:opacity-80 transition-all duration-300
                  ${isScrolled ? "text-neutral-black" : "text-neutral-white"}
                `}
                >
                  {item}
                  <ChevronDown className="w-4 h-4" />
                </a>
              ))}
            </div>

            {/* Desktop Action Buttons: Primary (Login) + Secondary (Get Rate quote) */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Primary CTA: Login button (solid blue) */}
              <Button variant="primary" size="sm" href="#login" className="font-bold tracking-wide">
                LOGIN
              </Button>
              {/* Secondary CTA: Get Rate (frosted glass effect, adapts to scroll state) */}
              <a
                href="#get-rate"
                className={`
                px-6 py-2.5 border-2 text-sm font-bold rounded-full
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
                block lg:hidden p-3 transition-all duration-300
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
          fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ease-in-out
          ${isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-label="Close menu"
      />

      {/* Mobile Menu Drawer (75% width, slide-in from right) */}
      <div
        className={`
          fixed top-0 right-0 bottom-0 w-3/4 z-50 bg-gradient-to-b from-navy-950 to-navy-900 transform transition-transform duration-300 ease-in-out lg:hidden
          ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between px-4 md:px-8 py-5 border-b border-white/10 bg-white/[0.03]">
            <Logo variant="white" />
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-3 text-neutral-white hover:bg-white/10 rounded-full transition-all duration-300"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Menu Items */}
          <div className="flex-1 overflow-y-auto py-4">
            <nav className="flex flex-col">
              {menuItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-4 md:px-6 py-4 border-b border-white/[0.06] text-neutral-white text-heading-md hover:bg-white/[0.05] active:bg-white/10 transition-all duration-300"
                >
                  {item}
                  <ChevronRight className="w-5 h-5 text-white/30" />
                </a>
              ))}
            </nav>
          </div>

          {/* Mobile Menu CTAs */}
          <div className="px-4 md:px-8 py-6 border-t border-white/10 bg-white/[0.02] space-y-3">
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
              className="
                block w-full text-center px-6 py-3 border-2 border-white/60 text-neutral-white bg-white/10
                text-base font-bold rounded-full backdrop-blur-xl backdrop-saturate-150 backdrop-brightness-110
                shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] hover:bg-white/20 transition-all duration-300 tracking-wide
              "
            >
              GET A RATE
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
