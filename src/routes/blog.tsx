import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Calendar, User, Clock, ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import RevealOnScroll from "@/components/cinema/RevealOnScroll";

const posts = [
  { id: 1, title: "The Great Migration: Nature's Greatest Spectacle", excerpt: "Witness millions of wildebeest and zebras in their annual journey across the Serengeti.", date: "2026-04-01", author: "Sarah Johnson", readTime: 5, category: "Wildlife", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&h=800&q=85&fit=crop" },
  { id: 2, title: "Climbing Kilimanjaro: A Journey to the Roof of Africa", excerpt: "A complete guide to conquering Africa's tallest peak with tips and preparation advice.", date: "2026-03-28", author: "Michael Chen", readTime: 8, category: "Adventure", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&q=85&fit=crop" },
  { id: 3, title: "Discovering Zanzibar's Hidden Beaches", excerpt: "Explore pristine white-sand beaches and turquoise waters off the coast of Tanzania.", date: "2026-03-24", author: "Emma Wilson", readTime: 6, category: "Beaches", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=800&q=85&fit=crop" },
];

export const Route = createFileRoute("/blog")({
  component: BlogPage,
  head: () => ({
    meta: [
      { title: "Travel Blog — LegadoSafaris" },
      { name: "description", content: "Stories, tips, and insights about safari adventures in Tanzania." },
      { property: "og:title", content: "Travel Blog — LegadoSafaris" },
      { property: "og:description", content: "Stories, tips, and insights about safari adventures in Tanzania." },
    ],
  }),
});

function BlogPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main>
      {/* Cinematic hero */}
      <section className="relative cinema-section pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 animate-slow-zoom"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1549366021-9f761d450615?w=1920&q=80)" }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-cinema-overlay" aria-hidden="true" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <RevealOnScroll>
            <p className="text-cinema-gold uppercase tracking-[0.4em] text-xs sm:text-sm font-semibold mb-4">
              Stories & Insights
            </p>
            <h1 className="text-editorial text-5xl sm:text-6xl md:text-7xl font-bold text-white italic mb-5">
              Travel Journal
            </h1>
            <p className="text-white/80 text-base md:text-lg max-w-xl mx-auto font-light leading-relaxed mb-8">
              Stories, tips, and insights from the heart of Tanzania.
            </p>
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/50" aria-hidden="true" />
              <input
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full glass-panel-strong text-white placeholder:text-white/50 rounded-full pl-11 pr-4 py-3 text-sm focus-ring-cinema outline-none"
              />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Posts grid */}
      <section className="py-20 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <RevealOnScroll key={post.id} delay={index * 100}>
                <article className="group bg-card rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 h-full flex flex-col border border-border hover:-translate-y-1">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms] ease-out"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="bg-safari-gradient text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                        {post.category}
                      </span>
                      <span className="bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs flex items-center gap-1">
                        <Clock className="h-3 w-3" />{post.readTime} min
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h2 className="text-editorial font-semibold text-xl mb-3 text-foreground italic leading-tight">
                      {post.title}
                    </h2>
                    <p className="text-muted-foreground text-sm mb-5 flex-1 leading-relaxed">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                      <span className="flex items-center gap-1.5"><User className="h-3 w-3" />{post.author}</span>
                      <span className="flex items-center gap-1.5"><Calendar className="h-3 w-3" />{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                    <Button variant="link" className="p-0 text-primary justify-start font-semibold tracking-wide group-hover:gap-2 gap-1 transition-all">
                      Read Story <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No posts found matching your search.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
