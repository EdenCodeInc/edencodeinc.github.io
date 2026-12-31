import { useState } from "react";
import { Logo } from "./Logo";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("info@edencode.ai");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const linkClass = "inline-block py-1 text-[15px] text-ink-2 hover:text-ink transition-colors";

  return (
    <footer className="border-t border-rule transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10">
          <div className="col-span-2 md:col-span-4">
            <div className="flex items-start gap-4">
              <a href="/" className="logo-hover shrink-0" aria-label="EdenCode home">
                <Logo className="w-10 h-10" />
              </a>
              <div>
                <a href="/" className="logo-hover inline-block mt-1.5 font-display font-bold text-[20px] tracking-[-0.02em] leading-none text-ink">
                  Eden<span className="logo-word-accent">Code</span>
                </a>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink-2">
                  Quantum networks you can count on.
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="mb-4 text-[15px] font-semibold text-ink">Product</p>
            <ul className="space-y-2.5">
              <li><a href="/product" className={linkClass}>Network Engine</a></li>
              <li><a href="/entanglement-as-a-service" className={linkClass}>Entanglement as a Service</a></li>
              <li><a href="/solutions" className={linkClass}>Solutions</a></li>
              <li><a href="/pilot" className={linkClass}>Work with us</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="mb-4 text-[15px] font-semibold text-ink">Technology</p>
            <ul className="space-y-2.5">
              <li><a href="/technology" className={linkClass}>Overview</a></li>
              <li><a href="/blogs" className={linkClass}>Research blog</a></li>
              <li><a href="/publications" className={linkClass}>Publications</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="mb-4 text-[15px] font-semibold text-ink">Company</p>
            <ul className="space-y-2.5">
              <li><a href="/news" className={linkClass}>News</a></li>
              <li><a href="/careers" className={linkClass}>Careers</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="mb-4 text-[15px] font-semibold text-ink">Connect</p>
            <ul className="space-y-2.5">
              <li>
                <a href="https://github.com/EdenCodeInc" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/company/edencode-inc" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  LinkedIn
                </a>
              </li>
              <li>
                <button onClick={handleCopyEmail} className={`${linkClass} text-left cursor-pointer`}>
                  {copied ? "Copied info@edencode.ai" : "Email"}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline mt-12 pt-6 flex flex-col sm:flex-row justify-between gap-2 text-[14px] text-ink-3">
          <span>© {currentYear} EdenCode Inc.</span>
          <span>Includes photos courtesy NASA/JPL-Caltech</span>
          <span>edencode.ai</span>
        </div>
      </div>
    </footer>
  );
}
