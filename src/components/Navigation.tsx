import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

// Trace the mark once per session, on the home page only. Decided at module
// load so the first paint already carries the class (no flicker).
const LOGO_INTRO_KEY = "ec-logo-intro";
const shouldPlayLogoIntro = (() => {
  try {
    if (window.location.pathname.replace(/\/$/, "") !== "") return false;
    if (sessionStorage.getItem(LOGO_INTRO_KEY)) return false;
    sessionStorage.setItem(LOGO_INTRO_KEY, "1");
    return true;
  } catch {
    return false;
  }
})();

const navLinks = [
  { path: "/product", label: "Product" },
  { path: "/solutions", label: "Solutions" },
  { path: "/technology", label: "Technology" },
  { path: "/news", label: "News" },
  { path: "/careers", label: "Careers" },
];

export function Navigation({ overPhoto = false }: { overPhoto?: boolean }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState("/");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setCurrentPath(window.location.pathname.replace(/\/$/, "") || "/");
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Research pages sit under Technology; the planned service sits under Product.
  const isActive = (path: string) =>
    currentPath === path ||
    (path === "/technology" && /^\/(blogs$|blog-|publications$)/.test(currentPath)) ||
    (path === "/product" && currentPath === "/entanglement-as-a-service");

  // Transparent while the page is at the top of a photo header.
  const over = overPhoto && !scrolled && !isMenuOpen;

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 border-b transition-colors duration-300 ${over ? "nav-over" : "bg-paper/85 backdrop-blur-xl border-rule"} ${scrolled ? "nav-scrolled" : ""}`}>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" className="logo-hover flex items-center gap-3">
          <Logo className="w-8 h-8 relative -top-px" intro={shouldPlayLogoIntro} />
          <span className="font-display font-bold text-[18px] tracking-[-0.02em] text-ink">
            Eden<span className="logo-word-accent">Code</span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-9">
          {navLinks.map((link) => (
            <a
              key={link.path}
              href={link.path}
              className={`nav-link ${isActive(link.path) ? "is-active" : ""}`}
            >
              {link.label}
            </a>
          ))}
          <a href="/pilot" className="btn btn-primary !py-2.5 !px-4 !text-[14px]">Talk to us</a>
        </div>

        <button
          className="lg:hidden p-2 -mr-2 text-ink"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden border-t border-rule bg-paper px-6 py-5 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.path}
              href={link.path}
              className={`nav-link ${isActive(link.path) ? "is-active" : ""} self-start`}
            >
              {link.label}
            </a>
          ))}
          <a href="/pilot" className="btn btn-primary self-start">Talk to us</a>
        </div>
      )}
    </nav>
  );
}
