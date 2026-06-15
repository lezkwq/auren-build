import type { Metadata } from 'next';
import { CampaignImage } from '@/components/ui/CampaignImage';
import { Reveal } from '@/components/ui/Reveal';
import { PageHeader } from '@/components/layout/PageHeader';

export const metadata: Metadata = {
  title: 'Sustainability — AUREN',
  description:
    'We are wary of the word. What we can tell you is what we actually do: where our fabric comes from, who makes it, and what we refuse.',
};

const commitments = [
  {
    title: 'We trace every fibre.',
    body: 'Five fabrics, five ateliers, all visited. We know the names of the people who make our clothes and the estates our wool comes from. We do not use materials whose origin we cannot follow back to its source.',
  },
  {
    title: 'We make less, on purpose.',
    body: 'We produce in small runs and we do not overstock. A garment that is never sold is the most wasteful garment of all. When a piece sells out, it waits until we can make it correctly again.',
  },
  {
    title: 'We do not run sales.',
    body: 'Discounting is a quiet form of waste — it sets prices too high, then clears the excess at a loss to the maker. We price each piece at what it costs to make it and pay for it fairly, once.',
  },
  {
    title: 'We design for a decade.',
    body: 'The most sustainable garment is the one you already own and still wear. We weigh our cotton, reinforce our seams, and choose fabrics that age rather than degrade, so that buying again is rarely necessary.',
  },
];

export default function SustainabilityPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Sustainability"
        title="We are wary of the word."
        standfirst="So instead of claiming it, we will tell you exactly what we do."
      />

      <section className="bg-cream pb-24 md:pb-32">
        <div className="container-page max-w-prose mx-auto">
          <Reveal>
            <div className="space-y-5 text-body-lg text-ink-soft leading-relaxed">
              <p>
                &ldquo;Sustainable&rdquo; has become a word that can mean almost
                anything, which is to say it has come to mean almost nothing. We
                would rather not use it as a badge.
              </p>
              <p>
                What we can offer is specifics. Not a pledge, not a percentage
                invented for a label — just an account of how the clothes are
                actually made, and what we have chosen not to do.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative h-[50vh] md:h-[65vh] w-full overflow-hidden">
        <CampaignImage
          variant="architectural"
          alt="AUREN — natural daylight crossing a quiet concrete interior"
          sizes="100vw"
        />
      </section>

      <section className="bg-cream-warm py-24 md:py-32">
        <div className="container-page max-w-prose mx-auto">
          <Reveal>
            <p className="small-caps-xs text-ink-muted mb-12">
              What we actually do
            </p>
          </Reveal>
          <div className="space-y-12">
            {commitments.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.05}>
                <div>
                  <h2 className="font-serif text-display-sm font-light italic text-ink mb-4 leading-tight">
                    {c.title}
                  </h2>
                  <p className="text-body-lg text-ink-soft leading-relaxed">
                    {c.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-page max-w-3xl mx-auto text-center">
          <Reveal>
            <p className="font-serif text-display-md font-light italic text-ink-soft leading-tight">
              The honest version of sustainability
              <br />
              is simply: make less, make it well, make it last.
            </p>
          </Reveal>
        </div>
      </section>
    </article>
  );
}
