import type { Metadata } from 'next';
import { Reveal } from '@/components/ui/Reveal';
import { PageHeader } from '@/components/layout/PageHeader';

export const metadata: Metadata = {
  title: 'Journal — AUREN',
  description:
    'Notes from the studio. On material, on making, on the slow work of keeping a wardrobe small.',
};

const entries = [
  {
    index: '01',
    date: 'March 2026',
    category: 'On material',
    title: 'Why we weigh our cotton',
    excerpt:
      'A t-shirt at 280gsm and a t-shirt at 140gsm are not the same garment with a different number. One drapes; one clings. One lasts a decade; one lasts a summer. The weight is the design.',
  },
  {
    index: '02',
    date: 'February 2026',
    category: 'From the atelier',
    title: 'Four hours, by hand, near Biella',
    excerpt:
      'Our ribbed knit takes four hours to finish. Not because the machine is slow, but because the finishing is not done by machine. We visited the mill in winter, when the wool still smells of the estate it came from.',
  },
  {
    index: '03',
    date: 'January 2026',
    category: 'On living with less',
    title: 'The wardrobe that started the house',
    excerpt:
      'AUREN began with the slow work of removing what didn\u2019t belong. What remained was a small group of garments worn until they softened into shape. This is a note on what stayed, and why.',
  },
  {
    index: '04',
    date: 'December 2025',
    category: 'On material',
    title: 'Linen is meant to wrinkle',
    excerpt:
      'We are often asked how to keep our linen from creasing. The honest answer: don\u2019t. A linen that does not wrinkle has been treated until it is no longer quite linen. The crease is the proof.',
  },
];

export default function JournalPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Journal"
        title="Notes from the studio."
        standfirst="On material, on making, on the slow work of keeping a wardrobe small."
      />

      <section className="bg-cream pb-24 md:pb-32">
        <div className="container-page max-w-2xl mx-auto">
          <ul>
            {entries.map((entry, i) => (
              <li key={entry.index}>
                <Reveal delay={i * 0.05}>
                  <article className="group py-12 border-t border-border first:border-t-0 cursor-default">
                    <div className="flex items-baseline justify-between gap-6 mb-5">
                      <p className="small-caps-xs text-ink-muted">
                        {entry.category}
                      </p>
                      <p className="small-caps-xs text-ink-faint">{entry.date}</p>
                    </div>
                    <h2 className="font-serif text-display-sm md:text-display-md font-light leading-tight mb-5 transition-opacity duration-300 group-hover:opacity-70">
                      {entry.title}
                    </h2>
                    <p className="text-body-lg text-ink-soft leading-relaxed">
                      {entry.excerpt}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream-warm py-20 md:py-28">
        <div className="container-page max-w-prose mx-auto text-center">
          <Reveal>
            <p className="text-body-lg text-ink-soft leading-relaxed italic">
              We write when there is something worth writing. The journal is
              sent with our seasonal letter, four times a year.
            </p>
          </Reveal>
        </div>
      </section>
    </article>
  );
}
