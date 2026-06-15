import type { Metadata } from 'next';
import { CampaignImage } from '@/components/ui/CampaignImage';
import { Reveal } from '@/components/ui/Reveal';
import { PageHeader } from '@/components/layout/PageHeader';

export const metadata: Metadata = {
  title: 'Care — AUREN',
  description:
    'How to care for natural fibres so they age rather than wear out. A short guide, by material.',
};

const materials = [
  {
    name: 'Cotton',
    detail: 'Heavyweight organic, 280–320gsm',
    notes: [
      'Wash cold with similar colours, and only when it truly needs it.',
      'Tumble dry low, or dry flat to keep the weight and shape.',
      'Iron warm, inside out. Garment-dyed cotton softens and settles with each wash — this is intended.',
    ],
  },
  {
    name: 'Merino & lambswool',
    detail: 'Undyed, knitted in Italy and England',
    notes: [
      'Hand wash cold, or dry clean. Never wring.',
      'Lay flat to dry, reshaping gently while damp.',
      'Steam to refresh between wears rather than washing. Wool resists odour and rarely needs more.',
      'Store folded, not hung — hanging stretches the shoulder over time.',
    ],
  },
  {
    name: 'Linen',
    detail: 'European flax, woven in Portugal',
    notes: [
      'Wash cold and line dry.',
      'Iron warm only if you wish — linen is meant to wrinkle, and a treated linen is no longer quite linen.',
      'It softens with every wash. The first wear is the stiffest it will ever be.',
    ],
  },
  {
    name: 'Wool-linen tailoring',
    detail: 'Blended for trousers and overshirts',
    notes: [
      'Dry clean only, and seldom.',
      'Steam to refresh and to drop creases.',
      'Hang on a wide hanger to hold the line of the leg.',
    ],
  },
];

export default function CarePage() {
  return (
    <article>
      <PageHeader
        eyebrow="Care"
        title="Made to age, not to wear out."
        standfirst="A natural fibre, looked after, only becomes more itself."
      />

      <section className="bg-cream pb-24 md:pb-32">
        <div className="container-page max-w-prose mx-auto">
          <Reveal>
            <div className="space-y-5 text-body-lg text-ink-soft leading-relaxed">
              <p>
                The most common mistake with good cloth is to wash it as often
                and as harshly as cheap cloth. Natural fibres do not need it,
                and it shortens their life. The guide below is short on purpose.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative h-[45vh] md:h-[60vh] w-full overflow-hidden">
        <CampaignImage
          variant="fabric-detail"
          alt="AUREN — close detail of knitted wool against warm linen"
          sizes="100vw"
        />
      </section>

      <section className="bg-cream-warm py-24 md:py-32">
        <div className="container-page max-w-2xl mx-auto">
          <div className="space-y-14">
            {materials.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.05}>
                <div>
                  <div className="flex items-baseline justify-between gap-6 mb-6 pb-4 border-b border-border">
                    <h2 className="font-serif text-display-sm font-light italic text-ink leading-tight">
                      {m.name}
                    </h2>
                    <p className="small-caps-xs text-ink-faint text-right">
                      {m.detail}
                    </p>
                  </div>
                  <ul className="space-y-3 text-body-lg text-ink-soft leading-relaxed">
                    {m.notes.map((note, ni) => (
                      <li key={ni}>{note}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-28">
        <div className="container-page max-w-prose mx-auto text-center">
          <Reveal>
            <p className="font-serif text-display-sm font-light italic text-ink-soft leading-relaxed">
              Wash less. Dry flat. Let the cloth rest.
            </p>
          </Reveal>
        </div>
      </section>
    </article>
  );
}
