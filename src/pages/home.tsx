import { ArrowRight } from "lucide-react";
import { ArrowLink, Banner, LightButton, PageShell, PhotoHero, SectionTitle, Tile } from "../components/PageParts";
import { BeforeAfter } from "../components/BeforeAfter";
import { ProductRender } from "../components/ProductRender";
import { Reveal } from "../components/Reveal";

const NEWS = [
  { title: "EdenCode at SC26 with NVIDIA accelerated computing", href: "/blog-sc26-quantum-ai-infrastructure" },
  { title: "Meet the processor that turns quantum signals into decisions", href: "/blog-quantum-data-processing-unit" },
  { title: "U.S. Department of Energy backs our work with UC San Diego and Berkeley Lab", href: "/news" },
];

export default function HomePage() {
  return (
    <PageShell>
      <PhotoHero
        tall
        image="earth"
        title="Quantum networks you can count on."
        text="EdenCode is building the intelligence to keep quantum connections working."
      >
        <LightButton href="/product">See the product</LightButton>
      </PhotoHero>

      <section className="relative isolate overflow-hidden min-h-[640px] md:min-h-[max(780px,66vw)] flex items-end">
        <ProductRender />
        <Reveal className="w-full max-w-6xl mx-auto px-6 pb-16 md:pb-24 text-center">
          <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] font-semibold tracking-[-0.03em] text-ink">Quantum Network Engine</h2>
          <p className="mt-5 mx-auto max-w-xl text-lg md:text-xl leading-relaxed text-ink-2">
            Spots trouble as it happens. Tells the network how to recover.
          </p>
          <div className="mt-8"><LightButton href="/product">Explore the Engine</LightButton></div>
          <p className="mt-6 text-[14px] text-ink-3">In development. Concept image.</p>
        </Reveal>
      </section>

      <section className="py-16 md:py-28">
        <Reveal className="max-w-6xl mx-auto px-4 md:px-6">
          <BeforeAfter />
        </Reveal>
      </section>

      <Banner image="chicago" title="Quantum connections, on demand" text="Our vision: choose two places, and we keep them connected.">
        <LightButton href="/entanglement-as-a-service">See where we’re going</LightButton>
      </Banner>

      <section className="py-24 md:py-36">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle>Made for the places where trust matters</SectionTitle>
          <div className="mt-12 grid md:grid-cols-2 gap-4">
            <Tile image="manhattan" title="Banking and finance" href="/solutions#finance" />
            <Tile image="highway" title="Telecom" href="/solutions#telecom" />
            <Tile image="datacenter" title="Data centers" href="/solutions#data-centers" />
            <Tile image="optics" title="Quantum network labs" href="/solutions#labs" />
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-36">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between gap-4">
            <SectionTitle>News</SectionTitle>
            <ArrowLink href="/news">All news</ArrowLink>
          </div>
          <ul className="mt-10">
            {NEWS.map((n) => (
              <li key={n.title} className="hairline">
                <a href={n.href} className="group flex items-center justify-between gap-6 py-6 md:py-7">
                  <span className="font-display text-xl md:text-2xl font-medium tracking-tight leading-snug text-ink group-hover:text-rust transition-colors">{n.title}</span>
                  <ArrowRight className="w-5 h-5 shrink-0 text-ink-2 transition-transform motion-safe:group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
