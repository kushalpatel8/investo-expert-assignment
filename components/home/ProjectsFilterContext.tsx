"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface ProjectsFilterState {
  city: string; // "" for all cities, or "gurgaon" | "noida" | "pune" | "mumbai" | "bangalore"
  type: string; // "" | "residential" | "commercial" | "plot"
  query: string;
  selectedProjectId: string | null;
  setCity: (city: string) => void;
  setType: (type: string) => void;
  setQuery: (q: string) => void;
  setSelectedProjectId: (id: string | null) => void;
  applySearch: (next: { city?: string; type?: string; query?: string }) => void;
}

const ProjectsFilterContext = createContext<ProjectsFilterState | null>(null);

export function ProjectsFilterProvider({ children }: { children: ReactNode }) {
  const [city, setCity] = useState<string>("gurgaon");
  const [type, setType] = useState<string>("");
  const [query, setQuery] = useState<string>("");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const applySearch = (next: { city?: string; type?: string; query?: string }) => {
    if (next.city !== undefined) setCity(next.city);
    if (next.type !== undefined) setType(next.type);
    if (next.query !== undefined) setQuery(next.query);
  };

  return (
    <ProjectsFilterContext.Provider
      value={{
        city,
        type,
        query,
        selectedProjectId,
        setCity,
        setType,
        setQuery,
        setSelectedProjectId,
        applySearch,
      }}
    >
      {children}
    </ProjectsFilterContext.Provider>
  );
}

export function useProjectsFilter() {
  const ctx = useContext(ProjectsFilterContext);
  if (!ctx) {
    throw new Error("useProjectsFilter must be used within ProjectsFilterProvider");
  }
  return ctx;
}
