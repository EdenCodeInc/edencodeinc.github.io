import { PageShell, PhotoHero } from "../components/PageParts";
import { Timeline } from "../components/Timeline";

export default function NewsPage() {
  return (
    <PageShell>
      <PhotoHero short image="chicago" title="News" text="What we have been up to." />
      <Timeline />
    </PageShell>
  );
}
