import type { CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { Reveal } from "./Reveal";

const rise = (ms: number) => ({ "--rise-delay": `${ms}ms` } as CSSProperties);

type PhotoProps = { name: string; alt?: string; className?: string; sizes?: string; eager?: boolean };

/** Photos we have at 2000px, with a 900px copy for phones. The rest are about 1000px wide. */
const LARGE = new Set(["earth", "coast", "chicago", "skyline", "quantumlab", "nightsky"]);

/** A photo from public/images. Sources and licenses: src/Attributions.md */
export function Photo({ name, alt = "", className = "", sizes = "100vw", eager }: PhotoProps) {
  return (
    <img
      src={`/images/${name}.webp`}
      srcSet={LARGE.has(name) ? `/images/${name}-900.webp 900w, /images/${name}.webp 2000w` : undefined}
      sizes={LARGE.has(name) ? sizes : undefined}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`object-cover ${className}`}
    />
  );
}

/** Navigation + main + closing banner + footer, shared by product pages. */
export function PageShell({ children, cta = true }: { children: ReactNode; cta?: boolean }) {
  return (
    <div className="min-h-screen bg-paper">
      <Navigation overPhoto />
      <main id="main">
        {children}
        {cta && (
          <Banner image="coast" title="Let’s build it together">
            <LightButton href="/pilot">Talk to us</LightButton>
          </Banner>
        )}
      </main>
      <Footer />
    </div>
  );
}

type HeroProps = {
  image?: string;
  /** Product image to use in place of a photo. */
  visual?: ReactNode;
  /** Lower header, for list pages. */
  short?: boolean;
  title: ReactNode;
  text: ReactNode;
  status?: string;
  /** Home page only: fills most of the screen. */
  tall?: boolean;
  /** Tailwind object-position class, to keep the subject in frame on phones. */
  position?: string;
  children?: ReactNode;
};

/** Full-width photo with the page title over it. */
export function PhotoHero({ image, visual, short, title, text, status, tall, position = "", children }: HeroProps) {
  return (
    <header
      className={`relative isolate overflow-hidden bg-paper text-white flex items-end ${visual ? "min-h-[max(100svh,62vw)]" : tall ? "min-h-[100svh]" : short ? "min-h-[46svh]" : "min-h-[76svh]"}`}
    >
      {image && <Photo name={image} eager className={`absolute inset-0 -z-20 w-full h-full ${position}`} />}
      {visual}
      <div className={`absolute inset-0 -z-10 bg-gradient-to-t from-paper to-transparent ${visual ? "via-paper/20" : "via-paper/55"}`} />
      <div className="w-full max-w-6xl mx-auto px-6 pt-32 pb-16 md:pb-24">
        {status && (
          <p className="rise mb-5 inline-block rounded-full border border-white/50 bg-black/30 px-4 py-1.5 text-[14px]" style={rise(0)}>
            {status}
          </p>
        )}
        <h1
          className={`rise ${visual ? "" : "max-w-4xl"} font-display font-semibold tracking-[-0.03em] leading-[1.02] ${tall ? "text-[clamp(2.9rem,7vw,6rem)]" : "text-[clamp(2.6rem,5.8vw,4.75rem)]"}`}
          style={rise(80)}
        >
          {title}
        </h1>
        <p className="rise mt-6 max-w-xl text-lg md:text-xl leading-relaxed text-white/90" style={rise(160)}>{text}</p>
        {children && <div className="rise mt-9 flex flex-wrap gap-3" style={rise(240)}>{children}</div>}
      </div>
    </header>
  );
}

/** Full-width photo between sections, with one message and one action. */
export function Banner({ image, title, text, children }: { image: string; title: string; text?: string; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-paper text-white">
      <Photo name={image} className="absolute inset-0 -z-20 w-full h-full" />
      <div className="absolute inset-0 -z-10 bg-black/45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-paper via-transparent to-paper" />
      <div className="max-w-6xl mx-auto px-6 py-28 md:py-44 text-center">
        <h2 className="mx-auto max-w-3xl font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold tracking-[-0.025em]">{title}</h2>
        {text && <p className="mt-5 mx-auto max-w-xl text-lg md:text-xl leading-relaxed text-white/90">{text}</p>}
        {children && <div className="mt-9 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
    </section>
  );
}

const lightBtn = "btn bg-white text-[#0A0A0C] border border-white hover:bg-white/85";
const outlineBtn = "btn border border-white/60 bg-black/20 text-white hover:bg-white/15";

/** Buttons for use on photos. */
export function LightButton({ href, children, outline }: { href: string; children: ReactNode; outline?: boolean }) {
  return (
    <a href={href} className={outline ? outlineBtn : lightBtn}>
      {children}
      {!outline && <ArrowRight className="w-4 h-4 btn-icon" />}
    </a>
  );
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="link-arrow py-1 !text-base">
      <span>{children}</span>
      <ArrowRight className="w-4 h-4" />
    </a>
  );
}

/** One large sentence on its own. */
export function Statement({ children }: { children: ReactNode }) {
  return (
    <section className="py-24 md:py-36">
      <Reveal className="max-w-6xl mx-auto px-6">
        <p className="max-w-4xl font-display text-[clamp(1.75rem,3.8vw,3.1rem)] font-medium tracking-[-0.02em] leading-[1.2] text-ink">
          {children}
        </p>
      </Reveal>
    </section>
  );
}

type FeatureProps = { id?: string; image: string; alt: string; title: string; children: ReactNode; flip?: boolean };

/** Large photo beside a short message. Alternate `flip` down the page. */
export function Feature({ id, image, alt, title, children, flip }: FeatureProps) {
  return (
    <section id={id} className="scroll-mt-16 py-10 md:py-16">
      <Reveal className="max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-8 md:gap-14 items-center">
        <div className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
          <Photo name={image} alt={alt} sizes="(min-width: 768px) 640px, 100vw" className="w-full aspect-[4/3] rounded-2xl" />
        </div>
        <div className="md:col-span-5">
          <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold tracking-[-0.02em] text-ink">{title}</h2>
          <div className="mt-5 text-lg leading-relaxed text-ink-2 space-y-5">{children}</div>
        </div>
      </Reveal>
    </section>
  );
}

type TileProps = { image: string; title: string; href: string };

/** Clickable photo with its title over it. */
export function Tile({ image, title, href }: TileProps) {
  return (
    <a href={href} className={`group relative isolate overflow-hidden rounded-2xl flex items-end min-h-[320px] md:min-h-[400px] bg-paper text-white`}>
      <Photo
        name={image}
        sizes="(min-width: 768px) 560px, 100vw"
        className="absolute inset-0 -z-20 w-full h-full transition-transform duration-700 motion-safe:group-hover:scale-105"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
      <div className="w-full p-7 md:p-8 flex items-center justify-between gap-6">
        <h3 className="font-display text-2xl md:text-[1.75rem] font-semibold tracking-tight">{title}</h3>
        <ArrowRight className="w-6 h-6 shrink-0 transition-transform motion-safe:group-hover:translate-x-1" />
      </div>
    </a>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="max-w-3xl font-display text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold tracking-[-0.025em] text-ink">{children}</h2>
  );
}

export function NumberedSteps({ items }: { items: Array<{ title: string; text: string }> }) {
  return (
    <ol className="grid md:grid-cols-3 gap-12 md:gap-10">
      {items.map((s, i) => (
        <li key={s.title}>
          <span className="font-display text-5xl font-semibold text-rust">{i + 1}</span>
          <h3 className="mt-5 font-display text-[1.6rem] font-semibold tracking-tight text-ink">{s.title}</h3>
          <p className="mt-3 text-lg leading-relaxed text-ink-2">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
