import Logo from "./Logo";
import { ChevronDown } from "lucide-react";

export default function Nav() {
  const menuItems = [
    "Loan Programs",
    "For Partners",
    "Portfolio",
    "Resources",
    "Company",
    "Contact",
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent px-20 py-4">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Logo />

        {/* Menu Items */}
        <div className="flex items-center gap-8">
          {menuItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-white text-base font-normal leading-[1.5] tracking-[-0.02em] flex items-center gap-1 hover:opacity-80 transition-opacity"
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
            className="px-6 py-3 bg-[#0050E6] text-white text-sm font-medium rounded-full hover:bg-[#0040B8] transition-colors"
          >
            LOGIN
          </a>
          <a
            href="#get-rate"
            className="px-6 py-3 border-2 border-white/90 text-white text-sm font-semibold rounded-full backdrop-blur-sm bg-white/10 hover:bg-white/20 hover:text-white transition-colors tracking-wider"
          >
            GET A RATE
          </a>
        </div>
      </div>
    </nav>
  );
}
