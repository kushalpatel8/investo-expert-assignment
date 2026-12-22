"use client";

import { useMemo, useState } from "react";
import { FEATURED_PROJECTS, PROJECT_FILTERS } from "@/lib/homepage-data";

export function FeaturedProjectsSection() {
  const [selectedFilter, setSelectedFilter] = useState<string>("Newest");

  const projects = useMemo(() => {
    if (selectedFilter === "Newest") return FEATURED_PROJECTS;
    const filtered = FEATURED_PROJECTS.filter((p) => p.category === selectedFilter);
    return filtered.length > 0 ? filtered : FEATURED_PROJECTS;
  }, [selectedFilter]);

  return (
    <section
      id="featured-projects"
      className="mx-auto w-full max-w-[1440px] px-5 py-14 sm:px-10 lg:px-[160px] lg:py-[100px]"
    >
      {/* Header & Filters */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <p className="text-[14px] sm:text-[15.36px] font-medium text-[#e51a4b]">
            Feature Projects
          </p>
          <div className="flex items-center gap-2">
            <h2 className="text-[20px] sm:text-[24.38px] font-medium text-[#070a0f]">
              Featured Project in Gurgaon
            </h2>
            <img
              src="/figma/3ceee1e3a267f6c6.svg"
              alt=""
              className="h-6 w-6 sm:h-[29.7px] sm:w-[29.7px] shrink-0"
            />
          </div>
          <p className="font-[family-name:var(--font-inter)] text-[11.52px] font-medium text-[#a7a7a7]">
            Curated opportunities matching your search.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 lg:gap-[21px]">
          {PROJECT_FILTERS.map((filter) => {
            const isActive = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                className={`h-[30.5px] rounded-[3px] px-3.5 text-[10px] sm:text-[11px] font-medium font-[family-name:var(--font-inter)] transition cursor-pointer ${
                  isActive
                    ? "bg-[#e51a4b] text-white"
                    : "border-[1.5px] border-[#ebeded] bg-white text-[#111] hover:border-[#e51a4b]/50"
                }`}
              >
                {filter}
              </button>
            );
          })}

          <a
            href="#featured-projects"
            className="inline-flex items-center gap-2.5 text-[12.19px] font-medium text-[#e51a4b] hover:underline ml-1"
          >
            <span>View All Projects</span>
            <img src="/figma/005404352fbc6b55.svg" alt="" className="h-[9px] w-[12px]" />
          </a>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[25px]">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-[10px] bg-white shadow-[0px_16px_28px_rgba(0,0,0,0.06),0px_2px_6px_rgba(0,0,0,0.06)] transition hover:-translate-y-1"
          >
            {/* Card Image */}
            <div className="relative h-[150px] sm:h-[136px] lg:h-[126px] w-full overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 top-0 h-[47px] bg-gradient-to-b from-black/65 to-transparent" />

              {/* Tag Badge */}
              <span className="absolute left-3 top-2 rounded-[5px] bg-white px-3 py-1.5 font-[family-name:var(--font-inter)] text-[9.14px] font-medium text-[#4d402d]">
                {project.tag}
              </span>

              {/* Developer Logo Chip */}
              {project.developerLogo && (
                <div className="absolute bottom-0 left-3 flex h-[23px] w-[47px] items-center justify-center rounded-t-[3px] bg-white px-1.5 shadow-sm">
                  <img
                    src={project.developerLogo}
                    alt=""
                    className="max-h-[15px] max-w-[34px] object-contain"
                  />
                </div>
              )}
            </div>

            {/* Card Body */}
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="text-[16px] font-medium text-[#222] leading-snug">
                  {project.title}
                </h3>
                <p className="mt-1 text-[12px] font-medium text-[#a0a1a1]">
                  {project.location}
                </p>

                <div className="mt-2.5 flex items-baseline gap-1 font-[family-name:var(--font-inter)]">
                  <span className="text-[16px] font-medium text-[#222]">
                    {project.price}
                  </span>
                  <span className="text-[12px] font-medium text-[#a0a1a1]">
                    {project.priceSuffix}
                  </span>
                </div>

                <p className="mt-1 font-[family-name:var(--font-inter)] text-[10px] font-medium text-[#a0a1a1]">
                  {project.bhk}
                </p>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-inter)] text-[10px] font-medium text-[#a0a1a1]">
                    {project.possession}
                  </span>
                  <span
                    className={`inline-flex items-center justify-center rounded-full border border-[#198838] px-2 py-0.5 text-[7px] font-medium text-[#198838] whitespace-nowrap ${
                      project.highlightScore ? "bg-[#f3f3df] border-transparent" : ""
                    }`}
                  >
                    Increment Score : {project.score}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className={`mt-3 flex h-[32px] w-full items-center justify-between rounded-[2px] px-3.5 text-[10.24px] font-medium text-white transition cursor-pointer ${
                  project.isPrimaryCta
                    ? "bg-[#e51a4b] hover:bg-[#c9143f]"
                    : "bg-[#9c9c9c] hover:bg-[#e51a4b]"
                }`}
              >
                <span>View Details</span>
                <img src="/figma/15b96b429da095e6.svg" alt="" className="h-[9px] w-[11px]" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
