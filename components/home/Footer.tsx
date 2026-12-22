import Link from "next/link";
import { HERO_ASSETS } from "@/lib/homepage-data";

export function Footer() {
  return (
    <footer className="w-full bg-black text-white py-14 lg:py-[80px]">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-10 px-5 sm:grid-cols-2 sm:px-10 lg:grid-cols-12 lg:gap-[56px] lg:px-[80px]">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-6">
          <Link href="/" className="inline-block" aria-label="InvestoXpert Home">
            <img
              src={HERO_ASSETS.footerLogo}
              alt="InvestoXpert"
              className="h-[59.5px] w-auto"
            />
          </Link>
          <p className="max-w-[330px] text-[15px] sm:text-[16px] font-normal leading-[1.5] text-white/90">
            InvestoXpert is one of the fastest growing companies in real estate arena offering
            comprehensive real estate solutions to fulfill myriad requirements of customers.
          </p>
        </div>

        {/* Contact Info */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-[18px] font-semibold">Contact Us</h3>
          <p className="text-[15px] sm:text-[16px] leading-[1.5] text-white/90">
            C-67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301 (U.P)
          </p>
          <p className="text-[15px] sm:text-[16px] leading-[1.5] text-white/90">
            CALL US: 9880083870
          </p>
          <p className="text-[15px] sm:text-[16px] leading-[1.5] text-white/90">
            MAIL US: info@investoxpert.com
          </p>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-[18px] font-semibold">Quick Links</h3>
          <ul className="space-y-3 text-[15px] sm:text-[16px] text-white/90">
            <li>
              <Link href="/" className="hover:text-[#e51a4b] transition">
                Home
              </Link>
            </li>
            <li>
              <a href="#featured-projects" className="hover:text-[#e51a4b] transition">
                Careers
              </a>
            </li>
            <li>
              <a href="#values-section" className="hover:text-[#e51a4b] transition">
                About Us
              </a>
            </li>
            <li>
              <a href="#conversation-cta" className="hover:text-[#e51a4b] transition">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-[18px] font-semibold">Resources</h3>
          <ul className="space-y-3 text-[15px] sm:text-[16px] text-white/90">
            <li>
              <a href="#conversation-cta" className="hover:text-[#e51a4b] transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#featured-projects" className="hover:text-[#e51a4b] transition">
                Blog
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
