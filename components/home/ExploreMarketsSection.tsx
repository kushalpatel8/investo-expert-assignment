"use client";

import type { ApiCity } from "@/lib/mock-api";
import { useProjectsFilter } from "@/components/home/ProjectsFilterContext";

interface ExploreMarketsSectionProps {
  cities: ApiCity[];
}

export function ExploreMarketsSection({ cities }: ExploreMarketsSectionProps) {
  const { setCity } = useProjectsFilter();

  const handleExploreCity = (slug: string) => {
    setCity(slug);
    const el = document.getElementById("featured-projects");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="mx-auto w-full max-w-[1440px] px-5 py-14 sm:px-10 lg:px-[160px] lg:py-[100px]">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2 max-w-[504px]">
          <p className="text-[16px] font-medium text-[#e51a4b]">Explore Market</p>
          <h2 className="text-[20px] sm:text-[24px] font-medium text-[#070a0f]">
            Fastest Growing Real Estate Markets in India
          </h2>
        </div>
        <p className="max-w-[439px] text-[14px] sm:text-[16px] font-light text-[#a7a7a7]">
          Explore high potential cities driving India’s real estate growth and investment returns.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-[10px]">
        {cities.map((city) => (
          <article
            key={city.slug}
            className="group overflow-hidden rounded-[4px] bg-white shadow-[0px_13px_22px_rgba(0,0,0,0.06),0px_1px_4px_rgba(0,0,0,0.06)] transition hover:-translate-y-1"
          >
            <div className="relative h-[140px] sm:h-[124px] w-full overflow-hidden">
              <img
                src={city.image}
                alt={city.name}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <span className="absolute right-2 top-2 rounded bg-black/60 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs">
                {city.projectCount} Projects
              </span>
            </div>

            <div className="p-4 space-y-2">
              <h3 className="text-[16px] font-medium text-black">{city.name}</h3>

              <div className="flex items-center gap-2 text-[12px]">
                <span className="font-light text-[#8d8d8d]">Avg Price</span>
                <span className="font-medium text-[#474248]">
                  <span className="font-[family-name:var(--font-inter)] font-light">₹</span>{" "}
                  {city.avgPricePerSqft.toLocaleString("en-IN")}/{" "}
                  <span className="text-[#abaaaa]">sq. ft.</span>
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleExploreCity(city.slug)}
                className="mt-1 flex w-full items-center justify-between rounded-[4px] border border-[#d9d9d9] px-3 py-1.5 text-[12px] font-medium text-[#a4a4a4] transition hover:border-[#e51a4b] hover:text-[#e51a4b] cursor-pointer"
              >
                <span>Explore {city.name}</span>
                <img src="/figma/392abe05c97223bb.svg" alt="" className="h-[8px] w-[10px]" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
