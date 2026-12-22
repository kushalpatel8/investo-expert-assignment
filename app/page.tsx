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

export default function HomePage() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-white">
      <HeroSection />
      <TrustedDevelopersBar />
      <FeaturedProjectsSection />
      <ExploreMarketsSection />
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
  );
}
