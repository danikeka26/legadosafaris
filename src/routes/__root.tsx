```import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/hooks/useAuth";
import { LocaleProvider } from "@/hooks/useLocale";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          Page not found
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "LegadoSafaris" },
      { name: "description", content: "Explore the heart of Tanzania with curated safari packages, wildlife adventures, and cultural experiences." },
      { name: "author", content: "LegadoSafaris" },
      { property: "og:title", content: "LegadoSafaris" },
      { property: "og:description", content: "Explore the heart of Tanzania with curated safari packages, wildlife adventures, and cultural experiences." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "LegadoSafaris" },
      { name: "twitter:description", content: "Explore the heart of Tanzania with curated safari packages, wildlife adventures, and cultural experiences." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/aqxLEbup2ZVlniaBNlYh5adtCGs1/social-images/social-1775849252065-logo.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/aqxLEbup2ZVlniaBNlYh5adtCGs1/social-images/social-1775849252065-logo.webp" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <LocaleProvider>
      <AuthProvider>
        <Navbar />
        <Outlet />
        <Footer />
        <Toaster position="top-right" richColors />
      </AuthProvider>
    </LocaleProvider>
  );
}
```


import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/hooks/useAuth";
import { LocaleProvider } from "@/hooks/useLocale";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground" aria-label="Error 404">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "LegadoSafaris — Tanzania Safari Adventures" },
      { name: "description", content: "Explore the heart of Tanzania with curated safari packages, wildlife adventures, and cultural experiences. Book your dream safari today." },
      { name: "theme-color", content: "#8B5E3C" },
      { name: "author", content: "LegadoSafaris" },
      { property: "og:title", content: "LegadoSafaris — Unforgettable Tanzania Safari Adventures" },
      { property: "og:description", content: "Explore the heart of Tanzania with curated safari packages, wildlife adventures, and cultural experiences." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&h=630&fit=crop" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "LegadoSafaris — Unforgettable Tanzania Safari Adventures" },
      { name: "twitter:description", content: "Explore the heart of Tanzania with curated safari packages, wildlife adventures, and cultural experiences." },
      { name: "twitter:image", content: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&h=630&fit=crop" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://images.unsplash.com" },
      { rel: "dns-prefetch", href: "https://cdn.pixabay.com" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <LocaleProvider>
      <AuthProvider>
        {/* Skip to main content for keyboard/screen reader users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          <Outlet />
        </main>
        <Footer />
        <WhatsAppButton />
        <Toaster position="top-right" richColors closeButton />
      </AuthProvider>
    </LocaleProvider>
  );
      }
