import { createFileRoute } from "@tanstack/react-router";
import HeroSection from "@/components/HeroSection";
import DestinationsPreview from "@/components/DestinationsPreview";
import PackagesPreview from "@/components/PackagesPreview";
import TestimonialsSection from "@/components/TestimonialsSection";
import YouTubeWildlifeSection from "@/components/YouTubeWildlifeSection";
import NewsletterSection from "@/components/NewsletterSection";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "LegadoSafaris — Unforgettable Tanzania Safari Adventures" },
      { name: "description", content: "Explore the heart of Tanzania with curated safari packages, wildlife adventures, and cultural experiences. Book your dream safari today." },
      { property: "og:title", content: "LegadoSafaris — Unforgettable Tanzania Safari Adventures" },
      { property: "og:description", content: "Explore the heart of Tanzania with curated safari packages, wildlife adventures, and cultural experiences." },
    ],
  }),
});

function Index() {
  return (
    <>
      <HeroSection />
      <DestinationsPreview />
      <PackagesPreview />
      <TestimonialsSection />
      <YouTubeWildlifeSection />
      <NewsletterSection />
    </>
  );
}
