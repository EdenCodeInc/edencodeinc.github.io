/** Rendered 3D concept image of the Network Engine. Fades into the page below it. */
export function ProductRender({ eager = false }: { eager?: boolean }) {
  return (
    <img
      src="/images/engine.webp"
      srcSet="/images/engine-1000.webp 1000w, /images/engine.webp 2000w"
      sizes="(min-width: 768px) 100vw, 150vw"
      width={2000}
      height={1125}
      alt="Concept image of the Quantum Network Engine: a slim dark metal module with glowing optical fibers plugged into its front panel"
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="engine-image absolute -z-20 max-w-none h-auto top-14 -left-[25%] w-[150%] md:top-0 md:left-0 md:w-full"
    />
  );
}
