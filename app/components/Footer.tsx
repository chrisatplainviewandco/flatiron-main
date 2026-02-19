import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-navy-950 text-white">
      {/* Main Footer Content */}
      <div className="max-w-container-max mx-auto px-4 md:px-8 lg:px-20 pb-12 pt-20">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-6">
          <Image
            src="/logo-icon-white.svg"
            alt="Flatiron"
            width={40}
            height={36}
          />
          <Image
            src="/logo-text-white.svg"
            alt="Flatiron"
            width={180}
            height={26}
          />
        </div>

        {/* 5 Column Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
          {/* Column 1: Loan Programs */}
          <div>
            <h3 className="text-footer-link text-heading-sm mb-6">
              Loan Programs
            </h3>
            <ul className="space-y-2 lg:space-y-4">
              <li>
                <Link
                  href="/products/fix-and-flips"
                  className="text-white text-body-xs hover:opacity-80 py-1 inline-block"
                >
                  Renovate & Resell
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white text-body-xs hover:opacity-80 py-1 inline-block"
                >
                  Vertical Construction
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white text-body-xs hover:opacity-80 py-1 inline-block"
                >
                  Lot & Land Acquisition
                </a>
              </li>
              <li>
                <Link
                  href="/products/stabilized-bridge"
                  className="text-white text-body-xs hover:opacity-80 py-1 inline-block"
                >
                  Short-Term Liquidity
                </Link>
              </li>
              <li>
                <Link
                  href="/products/rental-loans"
                  className="text-white text-body-xs hover:opacity-80 py-1 inline-block"
                >
                  Rental Loans
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Our Partners */}
          <div>
            <h3 className="text-footer-link text-heading-sm mb-6">
              Our Partners
            </h3>
            <ul className="space-y-2 lg:space-y-4">
              <li>
                <Link
                  href="/partners/brokers"
                  className="text-white text-body-xs hover:opacity-80 py-1 inline-block"
                >
                  For Brokers
                </Link>
              </li>
              <li>
                <Link
                  href="/partners/real-estate-agents"
                  className="text-white text-body-xs hover:opacity-80 py-1 inline-block"
                >
                  For Agents
                </Link>
              </li>
              <li>
                <Link
                  href="/partners/investors"
                  className="text-white text-body-xs hover:opacity-80 py-1 inline-block"
                >
                  For Borrowers
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="text-footer-link text-heading-sm mb-6">
              Quick Links
            </h3>
            <ul className="space-y-2 lg:space-y-4">
              <li>
                <a
                  href="#"
                  className="text-white text-body-xs hover:opacity-80 py-1 inline-block"
                >
                  IronLinc Login
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white text-body-xs hover:opacity-80 py-1 inline-block"
                >
                  Submit a Scenario
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Our Company */}
          <div>
            <h3 className="text-footer-link text-heading-sm mb-6">
              Our Company
            </h3>
            <ul className="space-y-2 lg:space-y-4">
              <li>
                <Link
                  href="/company"
                  className="text-white text-body-xs hover:opacity-80 py-1 inline-block"
                >
                  About Us
                </Link>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/flatiron-realty-capital/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white text-body-xs hover:opacity-80 py-1 inline-block"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white text-body-xs hover:opacity-80 py-1 inline-block"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-white text-body-xs hover:opacity-80 py-1 inline-block"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Contact Us */}
          <div>
            <h3 className="text-footer-link text-heading-sm mb-6">
              Contact Us
            </h3>
            <ul className="space-y-2 lg:space-y-4">
              <li>
                <a
                  href="tel:+15164126774"
                  className="text-white text-body-xs hover:opacity-80 py-1 inline-block"
                >
                  1 (516) 412-6774
                </a>
              </li>
              <li>
                <a
                  href="mailto:Contact@FlatironRealtyCapital.com"
                  className="text-white text-body-xs hover:opacity-80 py-1 inline-block break-all"
                >
                  Contact@FlatironRealtyCapital.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-360 mx-auto px-4 md:px-8 lg:px-20 pb-20">
        <div className="border-t border-white py-8 flex flex-col lg:flex-row gap-4 lg:justify-between items-center">
          <p className="text-white text-body-xs">
            © {new Date().getFullYear()} Flatiron Realty Capital
          </p>
          <div className="flex items-center gap-2 text-white text-body-xs">
            <a href="https://www.linkedin.com/company/flatiron-realty-capital/" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 py-2 px-1">
              LinkedIn
            </a>
            <span className="text-white/40">|</span>
            <a href="https://instagram.com/flatironrealtycapital" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 py-2 px-1">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
