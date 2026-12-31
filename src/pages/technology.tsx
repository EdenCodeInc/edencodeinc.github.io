import { ArrowLink, Feature, PageShell, PhotoHero, SectionTitle, Statement } from "../components/PageParts";

export default function TechnologyPage() {
  return (
    <PageShell>
      <PhotoHero
        image="quantumlab"
        title="An immune system for quantum technology"
        text="The idea behind everything we build."
      />

      <Statement>
        Your body notices an infection, fights it and remembers it. We are teaching quantum
        machines to do the same with errors.
      </Statement>

      <Feature image="fiber" alt="A bundle of glowing optical fibers" title="Notice">
        <p>Our AI looks for the telltale signs that something has gone wrong.</p>
      </Feature>
      <Feature flip image="chip" alt="Close-up of a circuit board" title="Fight back">
        <p>Fast electronics close to the machine work out a fix.</p>
      </Feature>
      <Feature image="datacenter" alt="Rows of servers" title="Remember">
        <p>The hardest cases train the next version.</p>
      </Feature>

      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle>Want the science?</SectionTitle>
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            <ArrowLink href="/blogs">Research blog</ArrowLink>
            <ArrowLink href="/publications">Publications</ArrowLink>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
