import { useState, useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

const attractions = [
  { name: "Serengeti National Park", lat: -2.333, lng: 34.833, type: "National Park", desc: "Home to the Great Migration" },
  { name: "Ngorongoro Crater", lat: -3.177, lng: 35.588, type: "Conservation Area", desc: "World's largest intact caldera" },
  { name: "Mount Kilimanjaro", lat: -3.076, lng: 37.353, type: "Mountain", desc: "Africa's highest peak (5,895m)" },
  { name: "Zanzibar", lat: -6.165, lng: 39.199, type: "Island", desc: "Tropical paradise & historic Stone Town" },
  { name: "Tarangire National Park", lat: -3.999, lng: 36.012, type: "National Park", desc: "Elephants & ancient baobabs" },
  { name: "Lake Manyara National Park", lat: -3.533, lng: 35.817, type: "National Park", desc: "Tree-climbing lions & flamingos" },
  { name: "Ruaha National Park", lat: -7.767, lng: 34.917, type: "National Park", desc: "Tanzania's largest national park" },
  { name: "Selous Game Reserve", lat: -9.0, lng: 37.4, type: "Game Reserve", desc: "UNESCO World Heritage Site" },
  { name: "Mikumi National Park", lat: -7.4, lng: 37.2, type: "National Park", desc: "Easy access from Dar es Salaam" },
  { name: "Arusha National Park", lat: -3.383, lng: 36.883, type: "National Park", desc: "Gateway to northern circuit" },
  { name: "Lake Victoria", lat: -1.5, lng: 33.0, type: "Natural Wonder", desc: "Africa's largest lake" },
  { name: "Mahale Mountains", lat: -6.1, lng: 29.917, type: "National Park", desc: "Chimpanzee trekking paradise" },
  { name: "Gombe Stream", lat: -4.667, lng: 29.633, type: "National Park", desc: "Jane Goodall's chimp research site" },
  { name: "Pemba Island", lat: -5.2, lng: 39.8, type: "Island", desc: "Pristine diving & snorkeling" },
  { name: "Mafia Island", lat: -7.85, lng: 39.75, type: "Island", desc: "Marine park & whale sharks" },
];

export const Route = createFileRoute("/map")({
  component: MapPage,
  head: () => ({
    meta: [
      { title: "Interactive Map — LegadoSafaris" },
      { name: "description", content: "Explore Tanzania's national parks, islands, and attractions on an interactive map." },
    ],
  }),
});

function MapPage() {
  const [selectedType, setSelectedType] = useState("all");
  const [isMapReady, setIsMapReady] = useState(false);
  const mapRef = useRef<any>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<any[]>([]);

  const types = ["all", ...Array.from(new Set(attractions.map((a) => a.type)))];
  const filtered = selectedType === "all" ? attractions : attractions.filter((a) => a.type === selectedType);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let cancelled = false;

    const init = async () => {
      const L = (await import("leaflet")).default;
      await import("leaflet/dist/leaflet.css");

      if (cancelled || !mapContainerRef.current || mapRef.current) return;

      L.Icon.Default.mergeOptions({
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      const map = L.map(mapContainerRef.current).setView([-6.0, 35.0], 6);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      mapRef.current = map;
      setIsMapReady(true);
    };

    init();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!isMapReady || !mapRef.current) return;
    const L = (window as any).L || null;
    if (!L) return;

    markersRef.current.forEach((m) => m?.remove?.());
    markersRef.current = [];

    filtered.forEach((a) => {
      try {
        const marker = L.marker([a.lat, a.lng])
          .addTo(mapRef.current!)
          .bindPopup(`<strong>${a.name}</strong><br/><em>${a.type}</em><br/>${a.desc}`);
        markersRef.current.push(marker);
      } catch {}
    });
  }, [filtered, isMapReady]);

  useEffect(() => {
    return () => {
      markersRef.current.forEach((m) => m?.remove?.());
      mapRef.current?.remove?.();
      mapRef.current = null;
    };
  }, []);

  return (
    <main className="pt-20">
      <section className="relative cinema-section pt-12 pb-10 md:pt-16 md:pb-12 overflow-hidden">
        <div className="absolute inset-0 bg-cinema-overlay" aria-hidden="true" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-cinema-gold uppercase tracking-[0.3em] text-xs font-semibold mb-3">Explore</p>
          <h1 className="text-editorial text-4xl md:text-5xl font-bold text-white italic mb-3">Interactive Map</h1>
          <p className="text-white/70 max-w-xl mx-auto">Discover parks, islands, mountains, and attractions across Tanzania.</p>
        </div>
      </section>

      <section className="bg-background py-10 md:py-14">
        <div className="container mx-auto px-4">
          <div className="flex justify-center gap-2 mb-6 flex-wrap">
            {types.map((tp) => (
              <Button key={tp} variant="outline" size="sm" onClick={() => setSelectedType(tp)}
                className={`rounded-full ${selectedType === tp ? "bg-safari-gradient text-white border-transparent shadow-glow-gold" : ""}`}>
                {tp === "all" ? "All" : tp}
              </Button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3 h-[500px] rounded-3xl overflow-hidden border border-border shadow-xl">
              <div ref={mapContainerRef} className="w-full h-full" />
            </div>
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
              {filtered.map((a) => (
                <div key={a.name} className="p-3 rounded-2xl bg-card border border-border hover:shadow-md hover:border-cinema-gold/50 transition-all cursor-pointer">
                  <p className="font-semibold text-sm text-foreground">{a.name}</p>
                  <p className="text-xs text-muted-foreground">{a.type} · {a.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
