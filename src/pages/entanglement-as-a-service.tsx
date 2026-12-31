import { LightButton, NumberedSteps, PageShell, PhotoHero, Statement } from "../components/PageParts";

const STEPS = [
  { title: "Choose your places", text: "Two offices, two data centers or two cities on the network." },
  { title: "Say what you need", text: "How much, how good and for how long." },
  { title: "We keep it running", text: "EdenCode manages the connection behind the scenes." },
];

export default function EaaSPage() {
  return (
    <PageShell>
      <PhotoHero
        image="chicago"
        status="Our vision. Not yet available."
        title="Entanglement as a Service"
        text="Quantum connections, ready when you need them."
      >
        <LightButton href="/pilot">Help shape it</LightButton>
      </PhotoHero>

      <Statement>
        Entanglement is a special link between two distant places. We want to make it as
        simple to order as bandwidth.
      </Statement>

      <section className="pb-28 md:pb-44">
        <div className="max-w-6xl mx-auto px-6">
          <NumberedSteps items={STEPS} />
        </div>
      </section>
    </PageShell>
  );
}
