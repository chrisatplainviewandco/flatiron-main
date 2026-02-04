"use client";

import { useState, useEffect } from "react";
import Logo from "./Logo";
import { ChevronDown } from "lucide-react";

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
        fixed top-0 left-0 right-0 z-50 px-20 transition-all duration-300
        ${
          isScrolled
            ? "bg-white/95 backdrop-blur-xl shadow-md border-b border-gray-200 py-3"
            : "bg-transparent py-4"
        }
      `}
      style={{ willChange: "background-color, backdrop-filter, box-shadow" }}
    >
      <div className="max-w-360 mx-auto">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Logo variant={isScrolled ? "black" : "white"} />

          {/* Menu Items */}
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

          {/* CTA Buttons */}
          <div className="flex items-center gap-4">
            <a
              href="#login"
              className="px-8 py-4 bg-[#0050E6] text-white text-base font-bold rounded-full hover:bg-[#0040B8] transition-colors tracking-wide"
            >
              LOGIN
            </a>
            <a
              href="#get-rate"
              className={`
              px-8 py-4 border-2 text-base font-bold rounded-full
              backdrop-blur-3xl transition-all duration-300 tracking-wide
              ${
                isScrolled
                  ? "border-black/30 text-black bg-white/30 hover:bg-white/50"
                  : "border-white/40 text-white bg-white/10 hover:bg-white/20"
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
