"use client";

import { useState } from "react";
import { MARKET_INSIGHTS } from "@/lib/homepage-data";

export function MarketIntelligenceSection() {
  const [pageIndex, setPageIndex] = useState(0);

  const rotateInsights = (dir: 1 | -1) => {
    setPageIndex((prev) => (prev + dir + MARKET_INSIGHTS.length) % MARKET_INSIGHTS.length);
  };

  const orderedInsights = MARKET_INSIGHTS.map(
    (_, idx) => MARKET_INSIGHTS[(idx + pageIndex) % MARKET_INSIGHTS.length]
  );

  return (
    <section className="relative mx-auto w-full max-w-[1440px] px-5 py-14 sm:px-10 lg:px-[160px] lg:py-[100px]">
      {/* Header */}
      <div className="max-w-[564px] space-y-2.5">
        <p className="text-[16px] sm:text-[17.4px] font-medium uppercase text-[#e51a4b]">
          Market Intelligence
        </p>
        <h2 className="text-[20px] sm:text-[22px] font-medium text-[#070a0f]">
          Insights That Move Markets
        </h2>
        <p className="text-[12px] font-normal leading-[17px] text-black/50 max-w-[464px]">
          Stay ahead with expert perspectives, industry developments, and market analysis shaping
          the future of real estate.
        </p>
      </div>

      {/* Cards Grid with Carousel Controls */}
      <div className="relative mt-6">
        <button
          type="button"
          onClick={() => rotateInsights(-1)}
          aria-label="Previous insights"
          className="hidden xl:flex absolute -left-[60px] top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-105 cursor-pointer"
        >
          <img
            src="/figma/b7f68d65a6f29ff9.svg"
            alt=""
            className="h-9 w-9 rotate-180"
          />
        </button>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-[35px] lg:gap-y-[37px]">
          {orderedInsights.map((item) => (
            <article
              key={item.id}
              className="flex flex-col sm:flex-row items-stretch gap-5 rounded-[6.4px] border-[1.6px] border-[#ebe6e6] bg-white p-3.5 shadow-[0px_13px_22px_rgba(0,0,0,0.06),0px_1px_4px_rgba(0,0,0,0.06)] transition hover:border-[#e51a4b]/40"
            >
              <div className="relative h-[180px] w-full sm:w-[220px] lg:w-[246px] shrink-0 overflow-hidden rounded-[7.4px] bg-[#717171]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between py-1">
                <div className="space-y-3">
                  <span className="inline-flex h-[27px] items-center justify-center rounded-[3.6px] bg-[#e51a4b] px-4 text-[10px] font-semibold text-white">
                    {item.badge}
                  </span>
                  <h3 className="text-[14.8px] font-medium leading-snug text-black">
                    {item.title}
                  </h3>
                  <p className="text-[11px] font-light leading-relaxed text-black/80">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between text-[10px] font-medium">
                  <span className="text-[#111]/50 hover:text-[#e51a4b] cursor-pointer">
                    Read more...
                  </span>
                  <span className="text-[#111] text-[11px]">{item.source}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          onClick={() => rotateInsights(1)}
          aria-label="Next insights"
          className="hidden xl:flex absolute -right-[60px] top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-105 cursor-pointer"
        >
          <img src="/figma/b7f68d65a6f29ff9.svg" alt="" className="h-9 w-9" />
        </button>

        {/* Mobile/Tablet Carousel Controls */}
        <div className="mt-5 flex justify-center gap-4 xl:hidden">
          <button
            type="button"
            onClick={() => rotateInsights(-1)}
            aria-label="Previous insights"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md cursor-pointer"
          >
            <img src="/figma/b7f68d65a6f29ff9.svg" alt="" className="h-9 w-9 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => rotateInsights(1)}
            aria-label="Next insights"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md cursor-pointer"
          >
            <img src="/figma/b7f68d65a6f29ff9.svg" alt="" className="h-9 w-9" />
          </button>
        </div>
      </div>
    </section>
  );
}
