"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import Button from "./shared/Button";

const SCROLL_THRESHOLD = 50;

interface MenuChild {
  label: string;
  href: string;
}

interface MenuItem {
  label: string;
  href?: string;
  children?: MenuChild[];
}

const menuItems: MenuItem[] = [
  {
    label: "Loan Programs",
    children: [
      { label: "Fix & Flip", href: "/products/fix-and-flips" },
      { label: "Rental Loans", href: "/products/rental-loans" },
      { label: "Stabilized Bridge", href: "/products/stabilized-bridge" },
    ],
  },
  {
    label: "For Partners",
    children: [
      { label: "For Brokers", href: "/partners/brokers" },
      { label: "For Agents", href: "/partners/real-estate-agents" },
      { label: "For Investors", href: "/partners/investors" },
    ],
  },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Resources", href: "#resources" },
  { label: "Company", href: "/company" },
  { label: "Contact", href: "#contact" },
];

interface NavProps {
  variant?: 'default' | 'light';
}

export default function Nav({ variant = 'default' }: NavProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Compute whether to use light appearance (white bg, dark text)
  const useLightAppearance = variant === 'light' || isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  const handleMouseEnter = useCallback((label: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveDropdown(label);
  }, []);

  const handleMouseLeave = useCallback(() => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  }, []);

  const toggleMobileAccordion = (label: string) => {
    setExpandedMobile((prev) => (prev === label ? null : label));
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setExpandedMobile(null);
  };

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-300
          ${
            isScrolled
              ? "bg-white/90 backdrop-blur-xl shadow-md border-b border-gray-200 py-4 px-4 lg:px-8 xl:px-16"
              : "bg-transparent py-4 px-4 lg:py-8 lg:px-8 xl:px-16"
          }
        `}
        style={{ willChange: "background-color, backdrop-filter, box-shadow" }}
      >
        <div className="max-w-container-nav mx-auto">
          <div className="flex items-center justify-between lg:justify-start gap-6">
            <Logo className="shrink-0" variant={useLightAppearance ? "black" : "white"} />

            {/* Desktop Navigation */}
            <div className="hidden lg:flex flex-1 min-w-0 items-center justify-center">
              <div className="flex items-center gap-0.5 xl:gap-2 h-10 rounded-full">
              {menuItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && handleMouseEnter(item.label)}
                  onMouseLeave={() => item.children && handleMouseLeave()}
                >
                  {item.children ? (
                    <button
                      type="button"
                      className={`
                        text-sm xl:text-base font-normal leading-normal tracking-tight
                        flex items-center justify-center gap-0.5 xl:gap-1 px-2 xl:px-4 py-2 rounded-lg h-10
                        whitespace-nowrap hover:opacity-80 transition-all duration-300
                        ${useLightAppearance ? "text-neutral-gray-900" : "text-neutral-white"}
                      `}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          activeDropdown === item.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href || "#"}
                      className={`
                        text-sm xl:text-base font-normal leading-normal tracking-tight
                        flex items-center justify-center px-2 xl:px-4 py-2 rounded-lg h-10
                        whitespace-nowrap hover:opacity-80 transition-all duration-300
                        ${useLightAppearance ? "text-neutral-gray-900" : "text-neutral-white"}
                      `}
                    >
                      {item.label}
                    </Link>
                  )}

                  {/* Desktop Dropdown Panel */}
                  {item.children && (
                    <div
                      className={`
                        absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-200
                        ${activeDropdown === item.label ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1"}
                      `}
                    >
                      <div
                        className={`
                          min-w-[220px] rounded-xl py-2 shadow-lg border
                          ${
                            useLightAppearance
                              ? "bg-neutral-white border-neutral-gray-200"
                              : "bg-navy-900/95 backdrop-blur-xl border-white/10"
                          }
                        `}
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={`
                              block px-5 py-2.5 text-body-sm transition-colors duration-200
                              ${
                                useLightAppearance
                                  ? "text-neutral-gray-600 hover:text-neutral-black hover:bg-neutral-gray-100"
                                  : "text-neutral-white/80 hover:text-neutral-white hover:bg-white/10"
                              }
                            `}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              </div>
            </div>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex shrink-0 items-center gap-2">
              <Button
                variant="primary"
                size="md"
                href="#login"
                className="h-12 px-6 text-base font-semibold uppercase"
              >
                LOGIN
              </Button>
              <a
                href="#get-rate"
                className={`
                h-12 px-6 flex items-center justify-center border text-base font-semibold uppercase
                rounded-full whitespace-nowrap transition-all duration-300
                ${
                  useLightAppearance
                    ? "border-neutral-gray-900 text-neutral-gray-900 hover:bg-neutral-gray-100"
                    : "border-white text-neutral-white bg-overlay-light hover:bg-overlay-medium"
                }
              `}
              >
                GET A RATE
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className={`
                block lg:hidden p-2.5 transition-colors duration-300
                ${useLightAppearance ? "text-neutral-black" : "text-neutral-white"}
              `}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Backdrop */}
      <div
        className={`
          fixed inset-0 z-40 bg-neutral-black/55 backdrop-blur-sm lg:hidden transition-opacity duration-300 ease-in-out
          ${isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}
        onClick={closeMobileMenu}
        aria-label="Close menu"
      />

      {/* Mobile Drawer */}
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
          {/* Mobile Header */}
          <div className="flex items-center justify-between px-5 py-6 md:px-8">
            <div className="space-y-1">
              <p className="text-eyebrow text-neutral-white/60">Menu</p>
              <Logo variant="white" />
            </div>
            <button
              onClick={closeMobileMenu}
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
                <div key={item.label}>
                  {item.children ? (
                    <>
                      {/* Accordion trigger */}
                      <button
                        type="button"
                        onClick={() => toggleMobileAccordion(item.label)}
                        className="group flex w-full items-center justify-between rounded-xl px-3 py-3 text-body-lg font-medium tracking-[-0.01em] text-neutral-white transition-all duration-300 hover:bg-neutral-white/[0.07] active:bg-neutral-white/[0.12]"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-neutral-white/35 transition-all duration-300 group-hover:text-neutral-white/70 ${
                            expandedMobile === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {/* Accordion content */}
                      <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${
                          expandedMobile === item.label ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="pl-4 pb-1">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={closeMobileMenu}
                              className="flex items-center justify-between rounded-lg px-3 py-2.5 text-body-md text-neutral-white/70 transition-all duration-300 hover:bg-neutral-white/[0.07] hover:text-neutral-white"
                            >
                              <span>{child.label}</span>
                              <ChevronRight className="h-3.5 w-3.5 text-neutral-white/25" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={item.href || "#"}
                      onClick={closeMobileMenu}
                      className="group flex items-center justify-between rounded-xl px-3 py-3 text-body-lg font-medium tracking-[-0.01em] text-neutral-white transition-all duration-300 hover:bg-neutral-white/[0.07] active:bg-neutral-white/[0.12]"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="h-4 w-4 text-neutral-white/35 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-neutral-white/70" />
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          </div>

          {/* Mobile CTAs */}
          <div className="px-5 pb-7 pt-4 md:px-8">
            <Button
              variant="primary"
              size="md"
              href="#login"
              className="w-full font-bold tracking-wide"
              onClick={closeMobileMenu}
            >
              LOGIN
            </Button>
            <a
              href="#get-rate"
              onClick={closeMobileMenu}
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
