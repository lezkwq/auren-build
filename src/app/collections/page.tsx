import type { Metadata } from 'next';
import Link from 'next/link';
import { CampaignImage } from '@/components/ui/CampaignImage';
import { Reveal } from '@/components/ui/Reveal';
import { PageHeader } from '@/components/layout/PageHeader';

export const metadata: Metadata = {
  title: 'Collections — AUREN',
  description:
    'AUREN does not work in seasons. We work in small capsules, released when they are ready and kept for as long as they are useful.',
};

const capsules = [
  {
    index: '01',
    name: 'The Foundation',
    period: 'Ongoing',
    description:
      'The pieces that began the house. A heavyweight cotton t-shirt, a pair of trousers that hang correctly, a knit that warms without weight. These do not leave the catalogue.',
    href: '/shop?category=essentials',
    variant: 'flat-lay-tee' as const,
  },
  {
    index: '02',
    name: 'Cold Rooms',
    period: 'Released autumn',
    description:
      'Knitwear for the months when the studio faces away from the sun. Undyed merino from a single estate, lambswool finished by hand in Yorkshire.',
    href: '/shop?category=knitwear',
    variant: 'fabric-detail' as const,
  },
  {
    index: '03',
    name: 'The Tailored Line',
    period: 'Ongoing',
    description:
      'Trousers and overshirts cut from a wool-linen blend that softens with every wear. Made for a relaxed leg and a clean drape.',
    href: '/shop?category=tailoring',
    variant: 'folded-bench' as const,
  },
];

export default function CollectionsPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Collections"
        title="We do not work in seasons."
        standfirst="We work in capsules — small, deliberate, kept for as long as they are useful."
      />

      {/* Manifesto */}
      <section className="bg-cream pb-24 md:pb-32">
        <div className="container-page max-w-prose mx-auto">
          <Reveal>
            <div className="space-y-5 text-body-lg text-ink-soft leading-relaxed">
              <p>
                A collection, for most houses, is a deadline. Four a year,
                sometimes more — each one arriving whether the work is finished
                or not, each one discounted to clear the shelf for the next.
              </p>
              <p>
                We have no interest in that rhythm. A capsule is released when
                the last question about it has been answered. Some have stayed
                with us for years. Some were made once. None were made to expire.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Capsule list — alternating editorial rows */}
      {capsules.map((capsule, i) => (
        <section
          key={capsule.index}
          className={i % 2 === 0 ? 'bg-cream-warm' : 'bg-cream'}
        >
          <div className="container-page py-20 md:py-28">
            <div
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
              }`}
            >
              <Reveal>
                <div className="relative aspect-[4/5] overflow-hidden bg-off-white">
                  <CampaignImage
                    variant={capsule.variant}
                    alt={`AUREN — ${capsule.name} capsule`}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div>
                  <p className="small-caps-xs text-ink-muted mb-4">
                    Capsule {capsule.index} · {capsule.period}
                  </p>
                  <h2 className="font-serif text-display-md font-light leading-tight italic mb-6">
                    {capsule.name}
                  </h2>
                  <p className="text-body-lg text-ink-soft leading-relaxed mb-8">
                    {capsule.description}
                  </p>
                  <Link
                    href={capsule.href}
                    className="link-underline small-caps inline-flex items-center gap-2 group"
                  >
                    View pieces
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 ease-auren group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      {/* Closing */}
      <section className="bg-cream-warm py-24 md:py-32">
        <div className="container-page max-w-3xl mx-auto text-center">
          <Reveal>
            <p className="font-serif text-display-md font-light italic text-ink-soft leading-tight">
              The next capsule will arrive when it is ready.
              <br />
              Not before.
            </p>
          </Reveal>
        </div>
      </section>
    </article>
  );
}
