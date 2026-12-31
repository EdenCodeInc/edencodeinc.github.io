import { LightButton, NumberedSteps, PageShell, PhotoHero, SectionTitle } from "../components/PageParts";

const EMAIL = "info@edencode.ai";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Working with EdenCode")}`;

const STEPS = [
  { title: "We listen", text: "Tell us about your network and what you wish it could do." },
  { title: "We test", text: "We try the Engine with your network and compare it with what you use today." },
  { title: "You decide", text: "See the difference, then choose whether to go further." },
];

export default function PilotPage() {
  return (
    <PageShell cta={false}>
      <PhotoHero image="road" title="Let’s build it together" text="We are looking for our first pilot partners.">
        <LightButton href={MAILTO}>{EMAIL}</LightButton>
      </PhotoHero>

      <section className="py-24 md:py-36">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle>How a pilot works</SectionTitle>
          <div className="mt-14">
            <NumberedSteps items={STEPS} />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
