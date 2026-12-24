"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Building2, CheckCircle2, Loader2, MapPin, X } from "lucide-react";
import { PROJECT_FILTERS } from "@/lib/homepage-data";
import {
  fetchProjectById,
  fetchProjects,
  type ApiProject,
  type ProjectsQueryParams,
} from "@/lib/mock-api";
import { useProjectsFilter } from "@/components/home/ProjectsFilterContext";

const CITY_OPTIONS = [
  { label: "Gurgaon", value: "gurgaon" },
  { label: "Noida", value: "noida" },
  { label: "Pune", value: "pune" },
  { label: "Mumbai", value: "mumbai" },
  { label: "Bangalore", value: "bangalore" },
  { label: "All Cities", value: "" },
] as const;

interface FeaturedProjectsSectionProps {
  initialProjects: ApiProject[];
  initialTotal: number;
}

export function FeaturedProjectsSection({
  initialProjects,
  initialTotal,
}: FeaturedProjectsSectionProps) {
  const { city, type, query, selectedProjectId, setCity, setType, setQuery, setSelectedProjectId } =
    useProjectsFilter();

  const [selectedFilter, setSelectedFilter] = useState<string>("Newest");
  const [showAll, setShowAll] = useState(false);
  const [cityMenuOpen, setCityMenuOpen] = useState(false);

  const [projects, setProjects] = useState<ApiProject[]>(initialProjects);
  const [total, setTotal] = useState<number>(initialTotal);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [detailProject, setDetailProject] = useState<ApiProject | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);

  const isFirstRender = useRef(true);

  const buildParams = useCallback((): ProjectsQueryParams => {
    const params: ProjectsQueryParams = {
      limit: showAll ? 12 : 4,
      page: 1,
    };
    if (city) params.city = city;
    if (type) params.type = type;
    if (query) params.q = query;

    switch (selectedFilter) {
      case "Highest ROI":
        params.sort = "roi";
        break;
      case "Luxury":
        params.tag = "luxury";
        params.sort = "newest";
        break;
      case "Ready To Move":
        params.status = "ready_to_move";
        params.sort = "newest";
        break;
      case "Under construction":
        params.status = "under_construction";
        params.sort = "newest";
        break;
      default:
        params.sort = "newest";
    }
    return params;
  }, [city, type, query, selectedFilter, showAll]);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchProjects(buildParams());
      setProjects(res.data);
      setTotal(res.meta.total);
    } catch (err) {
      setError((err as Error).message || "Unable to load projects.");
    } finally {
      setLoading(false);
    }
  }, [buildParams]);

  useEffect(() => {
    // Skip redundant client fetch on initial mount if SSR already provided Gurgaon Newest
    if (isFirstRender.current) {
      isFirstRender.current = false;
      if (
        initialProjects.length > 0 &&
        city === "gurgaon" &&
        !type &&
        !query &&
        selectedFilter === "Newest" &&
        !showAll
      ) {
        return;
      }
    }
    loadProjects();
  }, [city, type, query, selectedFilter, showAll, initialProjects.length, loadProjects]);

  useEffect(() => {
    if (!selectedProjectId) {
      setDetailProject(null);
      setDetailError(null);
      return;
    }

    let cancelled = false;
    setDetailLoading(true);
    setDetailError(null);

    fetchProjectById(selectedProjectId)
      .then((proj) => {
        if (!cancelled) setDetailProject(proj);
      })
      .catch((err) => {
        if (!cancelled) {
          setDetailError((err as Error).message || "Unable to load project details.");
        }
      })
      .finally(() => {
        if (!cancelled) setDetailLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedProjectId]);

  const activeCityLabel =
    CITY_OPTIONS.find((c) => c.value === city)?.label ?? "All Cities";

  const hasActiveSearchFilters = Boolean(query || type);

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

          <div className="relative flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCityMenuOpen((prev) => !prev)}
              className="flex items-center gap-2 text-left cursor-pointer group"
            >
              <h2 className="text-[20px] sm:text-[24.38px] font-medium text-[#070a0f] group-hover:text-[#e51a4b] transition">
                {city ? `Featured Project in ${activeCityLabel}` : "Featured Projects Across India"}
              </h2>
              <img
                src="/figma/3ceee1e3a267f6c6.svg"
                alt="Select city"
                className={`h-6 w-6 sm:h-[29.7px] sm:w-[29.7px] shrink-0 transition-transform ${
                  cityMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {cityMenuOpen && (
              <div className="absolute left-0 top-full z-30 mt-2 w-48 rounded-lg border border-neutral-200 bg-white py-1 shadow-lg">
                {CITY_OPTIONS.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => {
                      setCity(opt.value);
                      setCityMenuOpen(false);
                    }}
                    className={`block w-full px-4 py-2 text-left text-xs transition hover:bg-neutral-100 cursor-pointer ${
                      city === opt.value
                        ? "font-semibold text-[#e51a4b]"
                        : "text-[#32353b]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <p className="font-[family-name:var(--font-inter)] text-[11.52px] font-medium text-[#a7a7a7]">
              Curated opportunities matching your search ({total} found).
            </p>
            {hasActiveSearchFilters && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setType("");
                }}
                className="inline-flex items-center gap-1 rounded bg-[#e51a4b]/10 px-2 py-0.5 text-[10px] font-medium text-[#e51a4b] hover:bg-[#e51a4b]/20 cursor-pointer"
              >
                <span>
                  {query ? `“${query}”` : ""} {type ? `(${type})` : ""}
                </span>
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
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

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2.5 text-[12.19px] font-medium text-[#e51a4b] hover:underline ml-1 cursor-pointer"
          >
            <span>{showAll ? "Show Less" : "View All Projects"}</span>
            <img src="/figma/005404352fbc6b55.svg" alt="" className="h-[9px] w-[12px]" />
          </button>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
          <span>{error}</span>
          <button
            type="button"
            onClick={loadProjects}
            className="rounded bg-[#e51a4b] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#c9143f] cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {/* Loading Skeleton */}
      {loading ? (
        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[25px]">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="h-[310px] animate-pulse overflow-hidden rounded-[10px] bg-neutral-100"
            >
              <div className="h-[136px] bg-neutral-200" />
              <div className="space-y-3 p-4">
                <div className="h-4 w-3/4 rounded bg-neutral-200" />
                <div className="h-3 w-1/2 rounded bg-neutral-200" />
                <div className="h-4 w-2/3 rounded bg-neutral-200" />
                <div className="h-8 w-full rounded bg-neutral-200 mt-4" />
              </div>
            </div>
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="mt-7 rounded-[10px] border border-dashed border-neutral-300 bg-neutral-50 px-6 py-12 text-center">
          <p className="text-sm font-medium text-[#222]">
            No projects matched your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setCity("");
              setType("");
              setQuery("");
              setSelectedFilter("Newest");
            }}
            className="mt-3 rounded bg-[#e51a4b] px-4 py-2 text-xs font-medium text-white hover:bg-[#c9143f] cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        /* Cards Grid */
        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[25px]">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-[10px] bg-white shadow-[0px_16px_28px_rgba(0,0,0,0.06),0px_2px_6px_rgba(0,0,0,0.06)] transition hover:-translate-y-1"
            >
              {/* Card Image */}
              <div className="relative h-[150px] sm:h-[136px] lg:h-[126px] w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 top-0 h-[47px] bg-gradient-to-b from-black/65 to-transparent" />

                {/* Tag Badge */}
                {project.tagLabel && (
                  <span className="absolute left-3 top-2 rounded-[5px] bg-white px-3 py-1.5 font-[family-name:var(--font-inter)] text-[9.14px] font-medium text-[#4d402d]">
                    {project.tagLabel}
                  </span>
                )}

                {/* Developer Logo Chip */}
                {project.builder?.logo && (
                  <div className="absolute bottom-0 left-3 flex h-[23px] w-[47px] items-center justify-center rounded-t-[3px] bg-white px-1.5 shadow-sm">
                    <img
                      src={project.builder.logo}
                      alt={project.builder.name}
                      className="max-h-[15px] max-w-[34px] object-contain"
                    />
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="text-[16px] font-medium text-[#222] leading-snug">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-[12px] font-medium text-[#a0a1a1]">
                    {project.location}
                  </p>

                  <div className="mt-2.5 flex items-baseline gap-1 font-[family-name:var(--font-inter)]">
                    <span className="text-[16px] font-medium text-[#222]">
                      {project.priceLabel}*
                    </span>
                    <span className="text-[12px] font-medium text-[#a0a1a1]">
                      Onwards
                    </span>
                  </div>

                  <p className="mt-1 font-[family-name:var(--font-inter)] text-[10px] font-medium text-[#a0a1a1]">
                    {project.configLabel}
                  </p>

                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="font-[family-name:var(--font-inter)] text-[10px] font-medium text-[#a0a1a1]">
                      Possession: {project.possessionLabel}
                    </span>
                    <span
                      className={`inline-flex items-center justify-center rounded-full border border-[#198838] px-2 py-0.5 text-[7px] font-medium text-[#198838] whitespace-nowrap ${
                        index === 1 ? "bg-[#f3f3df] border-transparent" : ""
                      }`}
                    >
                      Increment Score : {project.roiScore}/10
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  className={`mt-3 flex h-[32px] w-full items-center justify-between rounded-[2px] px-3.5 text-[10.24px] font-medium text-white transition cursor-pointer ${
                    index === 0 || project.featured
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
      )}

      {/* Project Details Modal */}
      {selectedProjectId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProjectId(null)}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close project details"
              onClick={() => setSelectedProjectId(null)}
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#111] shadow hover:bg-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {detailLoading ? (
              <div className="flex h-64 items-center justify-center gap-2 text-sm text-neutral-600">
                <Loader2 className="h-5 w-5 animate-spin text-[#e51a4b]" />
                <span>Loading project details...</span>
              </div>
            ) : detailError ? (
              <div className="p-8 text-center">
                <p className="text-sm text-red-600">{detailError}</p>
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  className="mt-4 rounded bg-[#e51a4b] px-4 py-2 text-xs font-medium text-white cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : detailProject ? (
              <div>
                <div className="relative h-56 w-full">
                  <img
                    src={detailProject.image}
                    alt={detailProject.name}
                    className="h-full w-full object-cover"
                  />
                  {detailProject.tagLabel && (
                    <span className="absolute left-4 top-4 rounded bg-white px-3 py-1 text-xs font-medium text-[#4d402d]">
                      {detailProject.tagLabel}
                    </span>
                  )}
                </div>

                <div className="space-y-4 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-[#111]">
                        {detailProject.name}
                      </h3>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-neutral-500">
                        <MapPin className="h-3.5 w-3.5 text-[#e51a4b]" />
                        <span>{detailProject.location}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-[#111]">
                        {detailProject.priceLabel}*
                      </p>
                      <p className="text-[11px] text-neutral-500">Onwards</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 rounded-lg bg-neutral-50 p-4 text-xs sm:grid-cols-3">
                    <div>
                      <p className="text-neutral-500">Configurations</p>
                      <p className="mt-0.5 font-medium text-[#111]">
                        {detailProject.configLabel}
                      </p>
                    </div>
                    <div>
                      <p className="text-neutral-500">Possession</p>
                      <p className="mt-0.5 font-medium text-[#111]">
                        {detailProject.possessionLabel}
                      </p>
                    </div>
                    <div>
                      <p className="text-neutral-500">ROI Score</p>
                      <p className="mt-0.5 font-medium text-[#198838]">
                        {detailProject.roiScore}/10
                      </p>
                    </div>
                    <div>
                      <p className="text-neutral-500">Builder</p>
                      <p className="mt-0.5 flex items-center gap-1 font-medium text-[#111]">
                        <Building2 className="h-3.5 w-3.5 text-neutral-400" />
                        <span>{detailProject.builder.name}</span>
                      </p>
                    </div>
                    <div>
                      <p className="text-neutral-500">Property Type</p>
                      <p className="mt-0.5 font-medium capitalize text-[#111]">
                        {detailProject.type}
                      </p>
                    </div>
                    <div>
                      <p className="text-neutral-500">RERA Status</p>
                      <p className="mt-0.5 flex items-center gap-1 font-medium text-[#198838]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>{detailProject.reraRegistered ? "Registered" : "Pending"}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(null)}
                      className="rounded-md border border-neutral-300 px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 cursor-pointer"
                    >
                      Close
                    </button>
                    <a
                      href="#conversation-cta"
                      onClick={() => setSelectedProjectId(null)}
                      className="rounded-md bg-[#e51a4b] px-5 py-2 text-xs font-medium text-white hover:bg-[#c9143f]"
                    >
                      Schedule Site Visit
                    </a>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </section>
  );
}
