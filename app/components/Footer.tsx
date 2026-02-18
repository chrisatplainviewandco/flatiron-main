import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-white">
      <div className="bg-navy-950 px-8">
        <div className="max-w-container-nav mx-auto py-24 flex flex-col gap-8">
          {/* Logo */}
          <div className="flex items-center gap-2 h-[36px]">
            <Image
              src="/logo-icon-white.svg"
              alt="Flatiron"
              width={38}
              height={33}
              className="h-[33px] w-auto"
            />
            <Image
              src="/logo-text-white.svg"
              alt="Flatiron Realty Capital"
              width={206}
              height={29}
              className="h-[29px] w-auto"
            />
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:justify-between gap-8">
            {/* Column 1: Loan Programs */}
            <div className="flex flex-col gap-4">
              <h3 className="text-footer-heading">
                Loan Programs
              </h3>
              <ul className="flex flex-col gap-4">
                <li>
                  <Link
                    href="/products/fix-and-flips"
                    className="text-white text-body-xs hover:opacity-80"
                  >
                    Renovate & Resell
                  </Link>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white text-body-xs hover:opacity-80"
                  >
                    Vertical Construction
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white text-body-xs hover:opacity-80"
                  >
                    Lot & Land Acquisition
                  </a>
                </li>
                <li>
                  <Link
                    href="/products/stabilized-bridge"
                    className="text-white text-body-xs hover:opacity-80"
                  >
                    Short-Term Liquidity
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/rental-loans"
                    className="text-white text-body-xs hover:opacity-80"
                  >
                    Rental Loans
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Our Partners */}
            <div className="flex flex-col gap-4">
              <h3 className="text-footer-heading">
                Our Partners
              </h3>
              <ul className="flex flex-col gap-4">
                <li>
                  <Link
                    href="/partners/brokers"
                    className="text-white text-body-xs hover:opacity-80"
                  >
                    For Brokers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/partners/real-estate-agents"
                    className="text-white text-body-xs hover:opacity-80"
                  >
                    For Agents
                  </Link>
                </li>
                <li>
                  <Link
                    href="/partners/investors"
                    className="text-white text-body-xs hover:opacity-80"
                  >
                    For Borrowers
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Quick Links */}
            <div className="flex flex-col gap-4">
              <h3 className="text-footer-heading">
                Quick Links
              </h3>
              <ul className="flex flex-col gap-4">
                <li>
                  <a
                    href="#"
                    className="text-white text-body-xs hover:opacity-80"
                  >
                    IronLinc Login
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white text-body-xs hover:opacity-80"
                  >
                    Submit a Scenario
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Our Company */}
            <div className="flex flex-col gap-4">
              <h3 className="text-footer-heading">
                Our Company
              </h3>
              <ul className="flex flex-col gap-4">
                <li>
                  <Link
                    href="/company"
                    className="text-white text-body-xs hover:opacity-80"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white text-body-xs hover:opacity-80"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white text-body-xs hover:opacity-80"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="text-white text-body-xs hover:opacity-80"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 5: Contact Us */}
            <div className="flex flex-col gap-4">
              <h3 className="text-footer-heading">
                Contact Us
              </h3>
              <ul className="flex flex-col gap-4">
                <li>
                  <a
                    href="tel:+19119119119"
                    className="text-white text-body-xs hover:opacity-80"
                  >
                    +1 (911) 911-9119
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:loans@flatironrealtycapital.com"
                    className="text-white text-body-xs hover:opacity-80 break-all"
                  >
                    loans@flatironrealtycapital.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-white" />

          {/* Bottom Row */}
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <p className="text-body-xs text-white flex-1">
              © 2025 Flatiron Realty Capital
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-body-xs text-white hover:opacity-80">
                X
              </a>
              <div className="w-px h-4.5 bg-white" />
              <a href="#" className="text-body-xs text-white hover:opacity-80">
                LinkedIn
              </a>
              <div className="w-px h-4.5 bg-white" />
              <a href="#" className="text-body-xs text-white hover:opacity-80">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
