"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Building2 } from "lucide-react";
import { HERO_ASSETS } from "@/lib/homepage-data";

const SEARCH_TABS = ["Buy", "Rent", "AI"] as const;
type SearchTab = (typeof SEARCH_TABS)[number];

const PROPERTY_TYPES = ["Residential", "Commercial", "Plots", "Luxury Villas"];

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<SearchTab>("Buy");
  const [propertyType, setPropertyType] = useState("Residential");
  const [searchQuery, setSearchQuery] = useState("");
  const [typeMenuOpen, setTypeMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_ASSETS.heroImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleBrowse = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById("featured-projects");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="relative flex flex-col w-full min-h-[540px] sm:min-h-[580px] lg:h-[640px] xl:h-[680px] overflow-hidden bg-black">
      {/* Layered Hero Background Slideshow (3s per image) */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {HERO_ASSETS.heroImages.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt="Happy family at home with InvestoXpert"
            className={`absolute inset-0 h-full w-full object-cover object-top lg:object-[right_top] transition-opacity duration-700 ease-in-out ${
              idx === activeSlide ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        {/* Strong left black fade so copy & search bar stay crisp while right subject stays clear */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #000000 0%, rgba(0, 0, 0, 0.92) 22%, rgba(0, 0, 0, 0.55) 45%, rgba(0, 0, 0, 0) 70%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/30 lg:hidden" />
      </div>

      {/* Navbar */}
      <nav className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-4 sm:px-10 lg:px-[100px] lg:py-5">
        <Link href="/" className="shrink-0" aria-label="InvestoXpert Home">
          <img
            src={HERO_ASSETS.logo}
            alt="InvestoXpert"
            className="h-9 w-auto sm:h-11 lg:h-[44px]"
          />
        </Link>

        <a
          href="#conversation-cta"
          className="inline-flex h-10 lg:h-[46px] items-center justify-center rounded-full bg-white px-6 text-[13px] font-medium text-[#32353b] shadow-sm transition hover:bg-neutral-100"
        >
          Contact Us
        </a>
      </nav>

      {/* Hero Copy + Search Widget */}
      <div className="relative z-10 mx-auto flex flex-1 w-full max-w-[1440px] flex-col justify-between px-5 pt-6 pb-5 sm:px-10 md:px-16 lg:px-[140px] lg:pt-10 lg:pb-6">
        {/* Headline & Subtext */}
        <div className="max-w-[440px] text-white space-y-2.5 sm:space-y-3">
          <p className="text-[11px] sm:text-[13px] font-medium uppercase tracking-wide text-white/90">
            Trusted by 10,000+ Happy Property Buyers
          </p>

          <h1 className="text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.15] tracking-[-0.01em]">
            Find Your
            <br />
            Perfect Property
          </h1>

          <p className="max-w-[380px] text-[13px] sm:text-[14px] font-normal leading-[1.6] text-white/85">
            Verified properties, expert advice, and seamless support from search to ownership.
          </p>
        </div>

        {/* Search Tabs & Bar */}
        <div className="mt-8 sm:mt-12 lg:mt-16 w-full">
          {/* Tabs */}
          <div className="inline-flex overflow-hidden rounded-t-[6px] border-[0.5px] border-b-0 border-white/70 backdrop-blur-[10px]">
            {SEARCH_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center justify-center gap-1.5 px-6 py-2 sm:px-8 sm:py-2.5 text-[13px] font-medium transition cursor-pointer ${
                    isActive
                      ? "bg-white/50 text-white"
                      : tab === "AI"
                      ? "bg-white/15 text-white/80 hover:bg-white/25"
                      : "bg-white/25 text-white/80 hover:bg-white/35"
                  }`}
                >
                  <span>{tab}</span>
                  {tab === "AI" && (
                    <img
                      src={HERO_ASSETS.aiSparkle}
                      alt=""
                      className="h-3.5 w-3"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Search Form Card */}
          <form
            onSubmit={handleBrowse}
            className="w-full rounded-b-[6px] rounded-tr-[6px] bg-white px-4 py-4 sm:px-6 sm:py-4 shadow-xl"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-3">
              {/* Type Selector */}
              <div className="relative flex flex-col gap-0.5 lg:min-w-[140px]">
                <label className="text-[11px] font-medium text-[#32353b]/70">
                  Type
                </label>
                <button
                  type="button"
                  onClick={() => setTypeMenuOpen((prev) => !prev)}
                  className="flex items-center justify-between gap-2 text-left text-[14px] font-medium text-[#32353b] cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-[#32353b]/70 shrink-0" />
                    <span>{propertyType}</span>
                  </span>
                  <img
                    src={HERO_ASSETS.chevronDown}
                    alt=""
                    className={`h-4 w-4 transition-transform ${
                      typeMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {typeMenuOpen && (
                  <div className="absolute left-0 top-full z-30 mt-2 w-48 rounded-lg border border-neutral-200 bg-white py-1 shadow-lg">
                    {PROPERTY_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => {
                          setPropertyType(type);
                          setTypeMenuOpen(false);
                        }}
                        className={`block w-full px-4 py-2 text-left text-xs transition hover:bg-neutral-100 cursor-pointer ${
                          propertyType === type
                            ? "font-semibold text-[#e51a4b]"
                            : "text-[#32353b]"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Divider */}
              <div className="hidden lg:block h-8 w-px bg-neutral-200 shrink-0" />
              <div className="h-px w-full bg-neutral-200 lg:hidden" />

              {/* Where / Search Input */}
              <div className="flex flex-1 flex-col gap-0.5 lg:px-2">
                <label
                  htmlFor="hero-where-input"
                  className="text-[11px] font-medium text-[#32353b]/70"
                >
                  Where
                </label>
                <div className="flex items-center gap-2">
                  <img
                    src={HERO_ASSETS.searchIcon}
                    alt=""
                    className="h-4 w-4 shrink-0"
                  />
                  <input
                    id="hero-where-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by location, project, builder, PIN code, or ask AI..."
                    className="w-full bg-transparent text-[11px] sm:text-[12px] text-[#32353b] placeholder:text-black/50 focus:outline-none"
                  />
                  <img
                    src={HERO_ASSETS.aiSparkleSmall}
                    alt=""
                    className="h-3.5 w-3 shrink-0 hidden sm:block"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-1 lg:pt-0">
                <button
                  type="submit"
                  className="w-full lg:w-[164px] h-[44px] rounded-[6px] bg-[#e51a4b] px-5 text-[12px] font-medium text-white transition hover:bg-[#c9143f] cursor-pointer"
                >
                  Browse Properties
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </header>
  );
}
