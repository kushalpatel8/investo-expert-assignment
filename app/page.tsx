import { HeroSection } from "@/components/home/HeroSection";
import { TrustedDevelopersBar } from "@/components/home/TrustedDevelopersBar";
import { FeaturedProjectsSection } from "@/components/home/FeaturedProjectsSection";
import { ExploreMarketsSection } from "@/components/home/ExploreMarketsSection";
import { MarketIntelligenceSection } from "@/components/home/MarketIntelligenceSection";
import { AwardsSection } from "@/components/home/AwardsSection";
import { ConsultationBanner } from "@/components/home/ConsultationBanner";
import { WhyTrustSection } from "@/components/home/WhyTrustSection";
import { PresenceSection } from "@/components/home/PresenceSection";
import { VideoTestimonialsSection } from "@/components/home/VideoTestimonialsSection";
import { PastEventsSection } from "@/components/home/PastEventsSection";
import { InvestmentJourneySection } from "@/components/home/InvestmentJourneySection";
import { CoreValuesSection } from "@/components/home/CoreValuesSection";
import { ConnectionBanner } from "@/components/home/ConnectionBanner";
import { FaqSection } from "@/components/home/FaqSection";
import { Footer } from "@/components/home/Footer";
import { ProjectsFilterProvider } from "@/components/home/ProjectsFilterContext";
import {
  FEATURED_PROJECTS2 as FEATURED_PROJECTS,
  MARKET_CITIES,
} from "@/lib/homepage-data";
import {
  fetchCities,
  fetchProjects,
  type ApiCity,
  type ApiProject,
} from "@/lib/mock-api";

function getFallbackProjects(): ApiProject[] {
  return FEATURED_PROJECTS.map((p) => ({
    id: p.id,
    name: p.title,
    builder: { id: "partner", name: "Partner Developer", logo: p.developerLogo ?? "" },
    city: p.city,
    citySlug: p.city.toLowerCase(),
    locality: p.location,
    location: p.location,
    type: "residential",
    priceMin: 0,
    priceMax: null,
    priceLabel: p.price.replace(/\*$/, ""),
    bhk: [],
    configurations: [p.bhk],
    configLabel: p.bhk,
    status: "under_construction",
    possessionDate: null,
    possessionLabel: p.possession.replace(/^Possession:\s*/i, ""),
    roiScore: Number(p.score.split("/")[0]) || 9.0,
    tags: [],
    tagLabel: p.tag,
    image: p.image,
    launchedAt: "2025-01-01",
    featured: Boolean(p.isPrimaryCta),
    reraRegistered: true,
  }));
}

function getFallbackCities(): ApiCity[] {
  return MARKET_CITIES.map((c) => ({
    slug: c.name.toLowerCase(),
    name: c.name,
    avgPricePerSqft: Number(c.avgPrice.replace(/,/g, "")) || 10000,
    image: c.image,
    projectCount: 4,
  }));
}

export default async function HomePage() {
  let initialProjects: ApiProject[] = [];
  let initialTotal = 0;
  let initialCities: ApiCity[] = [];

  try {
    const [projectsRes, citiesRes] = await Promise.all([
      fetchProjects({ city: "gurgaon", sort: "newest", limit: 4 }, { next: { revalidate: 300 } }),
      fetchCities({ next: { revalidate: 300 } }),
    ]);
    initialProjects = projectsRes.data;
    initialTotal = projectsRes.meta.total;
    initialCities = citiesRes;
  } catch {
    initialProjects = getFallbackProjects();
    initialTotal = initialProjects.length;
    initialCities = getFallbackCities();
  }

  return (
    <ProjectsFilterProvider>
      <main className="flex min-h-screen w-full flex-col bg-white">
        <HeroSection />
        <TrustedDevelopersBar />
        <FeaturedProjectsSection
          initialProjects={initialProjects}
          initialTotal={initialTotal}
        />
        <ExploreMarketsSection cities={initialCities} />
        <MarketIntelligenceSection />
        <AwardsSection />
        <ConsultationBanner />
        <WhyTrustSection />
        <PresenceSection />
        <VideoTestimonialsSection />
        <PastEventsSection />
        <InvestmentJourneySection />
        <CoreValuesSection />
        <ConnectionBanner />
        <FaqSection />
        <Footer />
      </main>
    </ProjectsFilterProvider>
  );
}
