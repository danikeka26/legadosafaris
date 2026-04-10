import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

const heroImg = "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1600&h=900&fit=crop";

const HeroSection = () => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden">
    <img src={heroImg} alt="Serengeti at golden hour" className="absolute inset-0 w-full h-full object-cover" />
    <div className="absolute inset-0 bg-hero-overlay" />
    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-safari-gold text-lg font-medium tracking-wide uppercase mb-4"
      >
        Discover the wild beauty
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6 font-[var(--font-display)]"
      >
        Explore the Heart of{" "}
        <span className="text-gradient-safari">Tanzania</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-8"
      >
        From the endless Serengeti plains to the pristine beaches of Zanzibar, experience unforgettable safari adventures and cultural journeys.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <Button asChild size="lg" className="bg-safari-gradient text-primary-foreground text-lg px-8">
          <Link to="/packages">Explore Packages</Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8">
          <Link to="/custom-package">Build Custom Trip</Link>
        </Button>
      </motion.div>
    </div>
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2"
    >
      <ChevronDown className="h-8 w-8 text-primary-foreground/60" />
    </motion.div>
  </section>
);

export default HeroSection;
