

# Plan: Rebuild Legado Safari Website in This Project

## The Challenge

The **Legado** GitHub repo was built on an older Lovable stack (React 18 + React Router DOM + Vite SPA + Tailwind v3). This project uses the **modern TanStack Start** stack (React 19, file-based routing, SSR, Tailwind v4). The code cannot be copied directly — it needs to be adapted to the new architecture.

Additionally, this project has its own separate Lovable Cloud database, so the database tables from the original project need to be recreated here.

## What Will Be Built

The complete Legado Safaris website with all features from the GitHub repo:

**Pages (14 routes):**
- Homepage (hero, destinations preview, packages preview, testimonials, newsletter)
- Destinations listing + Destination detail page
- Tour Packages listing
- Interactive Map (Leaflet)
- Booking page
- My Bookings (authenticated)
- Custom Trip request
- About page
- Blog page
- Gallery page
- Contact page
- Auth page (login/signup)
- Admin Dashboard
- 404 Not Found

**Components:** Navbar, Footer, HeroSection, DestinationsPreview, PackagesPreview, TestimonialsSection, NewsletterSection, PhotoGallery, ScrollToTop

**Database tables** (via migrations):
- profiles, user_roles (with app_role enum)
- destinations, tour_packages, bookings
- custom_package_requests, reviews
- newsletter_subscribers, contact_messages
- Supporting functions (has_role, handle_new_user, update_updated_at, get_all_users_for_admin)

**Authentication:** Email/password signup & login with AuthProvider context, admin role checking

## Implementation Steps

1. **Create database tables** — Run all 4 migrations to set up the complete schema with RLS policies
2. **Install dependencies** — Add framer-motion, leaflet, @types/leaflet, recharts, react-hook-form, zod, @hookform/resolvers
3. **Create shared components** — Navbar (adapted to TanStack Router `<Link>`), Footer, HeroSection, DestinationsPreview, PackagesPreview, TestimonialsSection, NewsletterSection, PhotoGallery, ScrollToTop
4. **Create auth hook** — useAuth context provider with admin role checking
5. **Create route files** — Convert all 14 pages from `src/pages/` to `src/routes/` using TanStack Router file-based routing (e.g., `destinations.tsx`, `destinations.$slug.tsx`, `booking.tsx`, etc.)
6. **Update root layout** — Add AuthProvider, QueryClientProvider, Navbar, Footer in `__root.tsx`
7. **Adapt all imports** — Replace `react-router-dom` with `@tanstack/react-router`, update navigation patterns
8. **Add Tailwind styles** — Port any custom CSS and ensure Tailwind v4 compatibility

## Technical Notes

- React Router's `useNavigate`, `useParams`, `Link` will be replaced with TanStack Router equivalents
- `src/pages/*.tsx` pattern becomes `src/routes/*.tsx` with `createFileRoute` exports
- Assets like `hero-serengeti.jpg` will use URL strings (e.g., Unsplash) since we can't copy binary assets from GitHub
- The Leaflet map integration needs dynamic imports (client-only) to avoid SSR issues

## Estimated Scope

This is a large rebuild involving ~25-30 files. I will fetch and adapt the content of every page from the GitHub repo to preserve the exact design and functionality.

