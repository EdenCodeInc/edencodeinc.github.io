import { ArrowRight, ArrowUpRight } from "lucide-react";
import { newsItems } from "../data/news";

const month = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

/** News list: date and headline, each linking to the story. */
export function Timeline() {
  return (
    <section className="py-16 md:py-24">
      <ol className="max-w-6xl mx-auto px-6">
        {newsItems.map((item) => {
          const external = item.link?.startsWith("http");
          const Icon = external ? ArrowUpRight : ArrowRight;
          return (
            <li key={item.title} className="hairline">
              <a
                href={item.link}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group grid md:grid-cols-12 gap-2 md:gap-8 py-7 md:py-8"
              >
                <time dateTime={item.date} className="md:col-span-2 text-[15px] text-ink-2 md:pt-1">{month(item.date)}</time>
                <span className="md:col-span-10 flex items-start justify-between gap-6">
                  <h2 className="max-w-3xl font-display text-xl md:text-2xl font-medium tracking-tight leading-snug text-ink group-hover:text-rust transition-colors">
                    {item.title}
                  </h2>
                  <Icon className="w-5 h-5 mt-1 shrink-0 text-ink-2" />
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
