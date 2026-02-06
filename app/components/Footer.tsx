import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-navy-950 text-white">
      {/* Main Footer Content */}
      <div className="max-w-360 mx-auto px-4 md:px-8 lg:px-20 pb-12 pt-20">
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          {/* Column 1: Loan Programs */}
          <div>
            <h3 className="text-footer-link text-lg font-semibold mb-6">
              Loan Programs
            </h3>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-white text-base hover:opacity-80">
                  Renovate & Resell
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-base hover:opacity-80">
                  Vertical Construction
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-base hover:opacity-80">
                  Lot & Land Acquisition
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-base hover:opacity-80">
                  Short-Term Liquidity
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Our Partners */}
          <div>
            <h3 className="text-footer-link text-lg font-semibold mb-6">
              Our Partners
            </h3>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-white text-base hover:opacity-80">
                  For Brokers
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-base hover:opacity-80">
                  For Agents
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-base hover:opacity-80">
                  For Borrowers
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="text-footer-link text-lg font-semibold mb-6">
              Quick Links
            </h3>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-white text-base hover:opacity-80">
                  IronLinc Login
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-base hover:opacity-80">
                  Submit a Scenario
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Our Company */}
          <div>
            <h3 className="text-footer-link text-lg font-semibold mb-6">
              Our Company
            </h3>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-white text-base hover:opacity-80">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-base hover:opacity-80">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-base hover:opacity-80">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-base hover:opacity-80">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Contact Us */}
          <div>
            <h3 className="text-footer-link text-lg font-semibold mb-6">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+19119119119"
                  className="text-white text-base hover:opacity-80"
                >
                  +1 (911) 911-9119
                </a>
              </li>
              <li>
                <a
                  href="mailto:loans@flatironrealtycapital.com"
                  className="text-white text-base hover:opacity-80"
                >
                  loans@flatironrealtycapital.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-360 mx-auto px-4 md:px-8 lg:px-20 pb-20">
        <div className="border-t border-white/20 py-8 flex flex-col lg:flex-row gap-4 lg:justify-between items-center">
          <p className="text-white text-sm">© 2025 Flatiron Realty Capital</p>
          <div className="flex items-center gap-2 text-white text-sm">
            <a href="#" className="hover:opacity-80">
              X
            </a>
            <span className="text-white/40">|</span>
            <a href="#" className="hover:opacity-80">
              LinkedIn
            </a>
            <span className="text-white/40">|</span>
            <a href="#" className="hover:opacity-80">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
