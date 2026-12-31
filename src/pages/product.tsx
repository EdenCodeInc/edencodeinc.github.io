import { ProductRender } from "../components/ProductRender";
import { Banner, Feature, LightButton, PageShell, PhotoHero, Statement } from "../components/PageParts";

export default function ProductPage() {
  return (
    <PageShell cta={false}>
      <PhotoHero
        visual={<ProductRender eager />}
        status="In development. Concept image."
        title="Quantum Network Engine"
        text="The smart module that helps a quantum network look after itself."
      >
        <LightButton href="/pilot">Become a pilot partner</LightButton>
      </PhotoHero>

      <Statement>Quantum connections are delicate. The Engine is being built to help them recover.</Statement>

      <Feature image="strands" alt="Points of light at the ends of optical fibers" title="It watches">
        <p>It follows your network’s signals and notices when something goes wrong.</p>
      </Feature>
      <Feature flip image="traffic" alt="Streaks of traffic light curving between city towers at night" title="It responds">
        <p>It chooses the best way to recover while there is still time to act.</p>
      </Feature>
      <Feature image="datacenter" alt="Rows of servers" title="It learns">
        <p>Difficult moments become training for the next version.</p>
      </Feature>

      <div className="h-16 md:h-28" />
      <Banner image="quantumlab" title="Keep your network. Add the Engine." text="Designed to work with the equipment you already have.">
        <LightButton href="/pilot">Talk to us</LightButton>
        <LightButton href="/entanglement-as-a-service" outline>See what comes next</LightButton>
      </Banner>
    </PageShell>
  );
}
