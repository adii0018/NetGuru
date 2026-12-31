import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";

import { Preloader } from "@/components/arclight/Preloader";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { RouteErrorBoundary } from "@/components/layout/RouteErrorBoundary";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { HomePage } from "@/pages/HomePage";

const ServicesPage = lazy(() =>
  import("@/pages/ServicesPage").then((m) => ({ default: m.ServicesPage }))
);
const ImportantLinksPage = lazy(() =>
  import("@/pages/ImportantLinksPage").then((m) => ({ default: m.ImportantLinksPage }))
);
const GovernmentFormsPage = lazy(() =>
  import("@/pages/GovernmentFormsPage").then((m) => ({ default: m.GovernmentFormsPage }))
);
const EntranceExamsPage = lazy(() =>
  import("@/pages/EntranceExamsPage").then((m) => ({ default: m.EntranceExamsPage }))
);
const AboutPage = lazy(() =>
  import("@/pages/AboutPage").then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import("@/pages/ContactPage").then((m) => ({ default: m.ContactPage }))
);

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);
  return null;
}

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--accent)]" />
    </div>
  );
}

function MainContent() {
  const { pathname } = useLocation();
  const isFullBleedHero = pathname === "/" || pathname === "/about";

  return (
    <main id="main-content" className={isFullBleedHero ? "flex-1" : "flex-1 pt-12"}>
      <RouteErrorBoundary>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/*" element={<ServicesPage />} />
            <Route path="/important-links" element={<ImportantLinksPage />} />
            <Route path="/government-forms" element={<GovernmentFormsPage />} />
            <Route path="/entrance-exams" element={<EntranceExamsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </RouteErrorBoundary>
    </main>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SmoothScrollProvider>
        <div className="flex min-h-screen flex-col bg-[var(--background)] font-sans text-[var(--foreground)]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-foreground)]"
          >
            Skip to main content
          </a>

          <ScrollProgress className="h-[2px] bg-[var(--accent)]" />
          <Navbar />

          <MainContent />

          <Footer />
          <Preloader />
        </div>
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}

export default App;
