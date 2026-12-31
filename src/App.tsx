import { useState, useEffect, type ComponentType } from "react";
import HomePage from "./pages/home";
import ProductPage from "./pages/product";
import EaaSPage from "./pages/entanglement-as-a-service";
import SolutionsPage from "./pages/solutions";
import TechnologyPage from "./pages/technology";
import PilotPage from "./pages/pilot";
import NewsPage from "./pages/news";
import ResearchPage from "./pages/research";
import BlogAIQuantumErrorCorrection from "./pages/blog-ai-quantum-error-correction";
import BlogLLMAccuracy from "./pages/blog-llm-accuracy";
import BlogNvidiaIsing from "./pages/blog-nvidia-ising";
import BlogGraphTransformer from "./pages/blog-graph-transformer";
import BlogDecoderFactory from "./pages/blog-decoder-factory";
import BlogSampleComplexity from "./pages/blog-sample-complexity";
import BlogSC26QuantumAIInfrastructure from "./pages/blog-sc26-quantum-ai-infrastructure";
import BlogQuantumDataProcessingUnit from "./pages/blog-quantum-data-processing-unit";
import CareersPage from "./pages/careers";
import PublicationsPage from "./pages/publications";

// Get base path at module level
const BASE_PATH = import.meta.env?.BASE_URL || '/';

// Client-side navigation must keep the tab title in step (the prerendered
// shells only cover the first load). Mirrors scripts/prerender.mjs.
const TITLES: Record<string, string> = {
  "/": "EdenCode — Quantum Networks You Can Count On",
  "/product": "Quantum Network Engine — EdenCode",
  "/entanglement-as-a-service": "Entanglement as a Service — EdenCode",
  "/solutions": "Solutions — EdenCode",
  "/technology": "Technology — EdenCode",
  "/pilot": "Work With Us — EdenCode",
  "/news": "News — EdenCode",
  "/blogs": "Research — EdenCode",
  "/publications": "Publications — EdenCode",
  "/blog-sc26-quantum-ai-infrastructure": "EdenCode Advances Quantum Error Decoding with NVIDIA Accelerated Computing",
  "/blog-quantum-data-processing-unit": "From Quantum Measurements to Control Decisions — EdenCode Research",
  "/blog-sample-complexity": "How Much Can We Learn from Quantum Measurement Data? — EdenCode Research",
  "/blog-decoder-factory": "Distilling Knowledge from Search: Decoder Model Factory for Quantum LDPC Codes",
  "/blog-graph-transformer": "One Decoder for Every Quantum Code: EdenCode Releases the Graph Transformer Decoder",
  "/blog-nvidia-ising": "Scaling AI-Powered Quantum Error Correction with NVIDIA Ising and GPU Compute",
  "/blog-llm-accuracy": "How Focused Are LLMs? — EdenCode Research",
  "/blog-ai-quantum-error-correction": "AI for Quantum Error Correction — EdenCode Research",
  "/careers": "Careers — EdenCode",
};

const PAGES: Record<string, ComponentType> = {
  "/": HomePage,
  "/product": ProductPage,
  "/entanglement-as-a-service": EaaSPage,
  "/solutions": SolutionsPage,
  "/technology": TechnologyPage,
  "/pilot": PilotPage,
  "/news": NewsPage,
  "/blogs": ResearchPage,
  "/publications": PublicationsPage,
  "/careers": CareersPage,
  "/blog-ai-quantum-error-correction": BlogAIQuantumErrorCorrection,
  "/blog-llm-accuracy": BlogLLMAccuracy,
  "/blog-nvidia-ising": BlogNvidiaIsing,
  "/blog-graph-transformer": BlogGraphTransformer,
  "/blog-decoder-factory": BlogDecoderFactory,
  "/blog-sample-complexity": BlogSampleComplexity,
  "/blog-sc26-quantum-ai-infrastructure": BlogSC26QuantumAIInfrastructure,
  "/blog-quantum-data-processing-unit": BlogQuantumDataProcessingUnit,
};

function AppContent() {
  const [currentPage, setCurrentPage] = useState<string>("/");

  useEffect(() => {
    document.title = TITLES[currentPage] ?? TITLES["/"];
    // Links such as /solutions#trading: the section only exists once the page has rendered.
    if (window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    }
  }, [currentPage]);

  useEffect(() => {
    // Simple client-side routing
    const normalizePath = (raw: string) => {
      let p = raw;
      if (p.startsWith(BASE_PATH)) {
        p = p.slice(BASE_PATH.length - 1); // Keep leading slash
      }
      if (!p.startsWith('/')) {
        p = '/' + p;
      }
      // Strip trailing slash (except for root) so "/blog-foo/" and "/blog-foo"
      // both match. GitHub Pages 301-redirects extensionless paths that
      // resolve to a directory onto the trailing-slash form.
      if (p.length > 1 && p.endsWith('/')) {
        p = p.slice(0, -1);
      }
      return p;
    };

    const handleNavigation = () => {
      setCurrentPage(normalizePath(window.location.pathname));
    };

    // Listen for popstate (back/forward navigation)
    window.addEventListener("popstate", handleNavigation);

    // Handle initial page load
    handleNavigation();

    // Intercept link clicks
    const handleClick = (e: MouseEvent) => {
      // Leave "open in new tab" clicks to the browser.
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const target = e.target as HTMLElement;
      const link = target.closest("a");

      if (link && link.href && link.origin === window.location.origin) {
        const url = new URL(link.href);
        const path = normalizePath(url.pathname);

        // In-page anchors (including the skip link) scroll natively.
        if (url.hash && path === normalizePath(window.location.pathname)) return;

        if (path in PAGES) {
          e.preventDefault();
          window.history.pushState({}, "", link.href);
          setCurrentPage(path);
          window.scrollTo({ top: 0, behavior: "instant" });
        }
      }
    };

    document.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("popstate", handleNavigation);
      document.removeEventListener("click", handleClick);
    };
  }, []);

  const Page = PAGES[currentPage] ?? HomePage;
  return <Page />;
}

export default function App() {
  return <AppContent />;
}
