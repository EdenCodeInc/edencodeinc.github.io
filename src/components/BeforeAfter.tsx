import { useState } from "react";

const STATES = [
  {
    label: "Today",
    image: "link-lost",
    text: "Connections drop out, and everyone waits.",
    alt: "Two devices joined by optical fibers. The light fades out before it reaches the other side.",
  },
  {
    label: "With the Engine",
    image: "link-held",
    text: "Trouble is spotted and handled, so the connection holds.",
    alt: "The same two devices. The fibers glow all the way across.",
  },
];

/** The same rendered scene in two states: light lost on the way, and light arriving. Illustration only. */
export function BeforeAfter() {
  const [active, setActive] = useState(0);
  return (
    <div className="relative isolate overflow-hidden rounded-2xl md:rounded-3xl bg-black text-white">
      <div className="px-6 pt-10 md:pt-14 text-center">
        <h2 className="font-display text-[clamp(1.9rem,3.8vw,3rem)] font-semibold tracking-[-0.025em]">From fragile to dependable</h2>
        <div role="group" aria-label="Compare the connection" className="mt-7 inline-flex rounded-full border border-white/30 p-1">
          {STATES.map((s, i) => (
            <button
              key={s.label}
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className={`rounded-full px-5 py-3 text-base font-medium transition-colors ${active === i ? "bg-white text-[#0A0A0C]" : "text-white hover:bg-white/10"}`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
      <div className="relative -z-10 -mt-6 md:-mt-16 aspect-[4/3] md:aspect-[45/19]">
        {STATES.map((s, i) => (
          <img
            key={s.image}
            src={`/images/${s.image}.webp`}
            alt={s.alt}
            aria-hidden={active !== i}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 motion-reduce:transition-none ${i === 0 || active === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent" />
      </div>
      <div className="-mt-12 md:-mt-24 px-6 pb-8 md:pb-10 text-center">
        <p aria-live="polite" className="text-lg md:text-xl">{STATES[active].text}</p>
        <p className="mt-3 text-[14px] text-white/70">Illustration of our goal, not a measurement.</p>
      </div>
    </div>
  );
}
