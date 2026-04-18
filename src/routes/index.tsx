import { createFileRoute } from "@tanstack/react-router";
import HeroSection from "@/components/HeroSection";
import ScrollNarrative from "@/components/ScrollNarrative";
import DestinationsPreview from "@/components/DestinationsPreview";
import PackagesPreview from "@/components/PackagesPreview";
import TestimonialsSection from "@/components/TestimonialsSection";
import YouTubeWildlifeSection from "@/components/YouTubeWildlifeSection";
import NewsletterSection from "@/components/NewsletterSection";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "LegadoSafaris — Experience Tanzania Like Never Before" },
      { name: "description", content: "Cinematic luxury safaris in Tanzania. Curated journeys through the Serengeti, Ngorongoro, Kilimanjaro and Zanzibar. Book your dream safari today." },
      { property: "og:title", content: "LegadoSafaris — Experience Tanzania Like Never Before" },
      { property: "og:description", content: "Cinematic luxury safaris in Tanzania. Curated journeys, wildlife adventures, and cultural experiences." },
    ],
  }),
});

function Index() {
  return (
    <>
      <HeroSection />
      <ScrollNarrative />
      <DestinationsPreview />
      <PackagesPreview />
      <TestimonialsSection />
      <YouTubeWildlifeSection />
      <NewsletterSection />
    </>
  );
}
