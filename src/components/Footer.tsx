import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-safari-earth text-safari-cream">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src="/logo.png" alt="LegadoSafaris" className="h-10 w-auto" />
            <h3 className="text-xl font-bold font-[var(--font-display)]">
              <span className="text-gradient-safari">Legado</span>Safaris
            </h3>
          </div>
          <p className="text-sm opacity-80">
            Crafting unforgettable safari adventures in Tanzania since 2010.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm opacity-80">
            <Link to="/destinations" className="hover:opacity-100">Destinations</Link>
            <Link to="/packages" className="hover:opacity-100">Packages</Link>
            <Link to="/about" className="hover:opacity-100">About Us</Link>
            <Link to="/contact" className="hover:opacity-100">Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Adventures</h4>
          <div className="flex flex-col gap-2 text-sm opacity-80">
            <Link to="/custom-package" className="hover:opacity-100">Custom Trip</Link>
            <Link to="/map" className="hover:opacity-100">Interactive Map</Link>
            <Link to="/gallery" className="hover:opacity-100">Gallery</Link>
            <Link to="/blog" className="hover:opacity-100">Blog</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <div className="flex flex-col gap-2 text-sm opacity-80">
            <div className="flex items-center gap-2"><Mail className="h-4 w-4" /><span>info@legadosafaris.com</span></div>
            <div className="flex items-center gap-2"><Phone className="h-4 w-4" /><span>+255 123 456 789</span></div>
            <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /><span>Arusha, Tanzania</span></div>
          </div>
        </div>
      </div>
      <div className="border-t border-safari-cream/20 mt-8 pt-6 text-center text-sm opacity-60">
        © {new Date().getFullYear()} LegadoSafaris. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
