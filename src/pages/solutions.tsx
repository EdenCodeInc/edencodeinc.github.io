import { Feature, PageShell, PhotoHero } from "../components/PageParts";

export default function SolutionsPage() {
  return (
    <PageShell>
      <PhotoHero
        image="skyline"
        title="For the places where trust matters"
        text="Who stands to gain first from quantum networks."
      />
      <div className="py-12 md:py-20">
        <Feature id="finance" image="manhattan" alt="Lower Manhattan skyline at dusk" title="Banking and finance">
          <p>Some records must stay private for decades. Quantum links could add another layer of protection.</p>
        </Feature>
        <Feature id="telecom" flip image="tower" alt="A telecommunications tower against a pale sky" title="Telecom">
          <p>Offer your customers a new kind of connection, and one they can depend on.</p>
        </Feature>
        <Feature id="data-centers" image="datacenter" alt="Rows of servers lit in blue" title="Data centers">
          <p>Help protect the sensitive files that travel between your sites.</p>
        </Feature>
        <Feature id="labs" flip image="optics" alt="Lenses and mirrors on a laser table" title="Quantum network labs">
          <p>Take your network from experiment toward everyday use.</p>
        </Feature>
      </div>
    </PageShell>
  );
}
