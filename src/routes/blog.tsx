import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Calendar, User, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const posts = [
  { id: 1, title: "The Great Migration: Nature's Greatest Spectacle", excerpt: "Witness millions of wildebeest and zebras in their annual journey across the Serengeti.", date: "2026-04-01", author: "Sarah Johnson", readTime: 5, category: "Wildlife", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=500&h=300&fit=crop" },
  { id: 2, title: "Climbing Kilimanjaro: A Journey to the Roof of Africa", excerpt: "A complete guide to conquering Africa's tallest peak with tips and preparation advice.", date: "2026-03-28", author: "Michael Chen", readTime: 8, category: "Adventure", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop" },
  { id: 3, title: "Discovering Zanzibar's Hidden Beaches", excerpt: "Explore pristine white-sand beaches and turquoise waters off the coast of Tanzania.", date: "2026-03-24", author: "Emma Wilson", readTime: 6, category: "Beaches", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=300&fit=crop" },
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
    <div className="pt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <p className="text-primary font-medium uppercase tracking-wide mb-2">Stories & Insights</p>
          <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-display)] mb-4">Travel Blog</h1>
          <p className="text-muted-foreground mb-6">Discover stories, tips, and insights about safari adventures in Tanzania.</p>
          <Input placeholder="Search articles..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-md mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post, index) => (
            <motion.div key={post.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }}>
              <Card className="overflow-hidden group hover:shadow-xl transition-shadow h-full flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-semibold">{post.category}</span>
                    <span className="bg-foreground/50 text-primary-foreground px-2 py-1 rounded-full text-xs flex items-center gap-1"><Clock className="h-3 w-3" />{post.readTime} min read</span>
                  </div>
                </div>
                <CardContent className="p-5 flex-1 flex flex-col">
                  <h3 className="font-semibold text-lg mb-2 font-[var(--font-display)]">{post.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 flex-1">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><User className="h-3 w-3" />{post.author}</span>
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                  <Button variant="link" className="mt-3 p-0 text-primary justify-start">Read More <ArrowRight className="h-4 w-4 ml-1" /></Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No posts found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
