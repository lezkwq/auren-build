import type { Metadata } from 'next';
import { Reveal } from '@/components/ui/Reveal';
import { PageHeader } from '@/components/layout/PageHeader';

export const metadata: Metadata = {
  title: 'Press — AUREN',
  description:
    'Selected words written about AUREN, and a note for those who wish to write more.',
};

const quotes = [
  {
    text: 'A house that has decided, quite deliberately, to grow slowly — and is all the better for it.',
    source: 'Atelier Notes',
    detail: 'Spring 2026',
  },
  {
    text: 'The kind of t-shirt you only understand once you have worn it for a year.',
    source: 'The Quiet Review',
    detail: 'February 2026',
  },
  {
    text: 'Restraint, treated not as a limitation but as the entire point.',
    source: 'Form & Cloth',
    detail: 'Winter 2025',
  },
];

export default function PressPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Press"
        title="What has been written."
      />

      {/* Pull-quotes */}
      <section className="bg-cream pb-12 md:pb-20">
        <div className="container-page max-w-3xl mx-auto">
          <div className="space-y-16 md:space-y-24">
            {quotes.map((q, i) => (
              <Reveal key={q.source} delay={i * 0.05}>
                <figure className="text-center">
                  <blockquote className="font-serif text-display-sm md:text-display-md font-light italic text-ink leading-tight mb-8">
                    &ldquo;{q.text}&rdquo;
                  </blockquote>
                  <figcaption className="small-caps-xs text-ink-muted">
                    {q.source} · {q.detail}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Press enquiries */}
      <section className="bg-cream-warm py-24 md:py-32">
        <div className="container-page max-w-prose mx-auto">
          <Reveal>
            <p className="small-caps-xs text-ink-muted mb-6">Press enquiries</p>
            <h2 className="font-serif text-display-md font-light leading-tight italic mb-10">
              For writers and editors.
            </h2>
            <div className="space-y-5 text-body-lg text-ink-soft leading-relaxed">
              <p>
                We are a small house and we answer press enquiries personally.
                If you are writing about AUREN and need images, material details,
                or a conversation, we are glad to help.
              </p>
              <p>
                Write to{' '}
                <a href="mailto:contact@aurenwear" className="link-underline">
                  contact@aurenwear
                </a>{' '}
                with a note on your publication and what you are working on.
                High-resolution imagery and a brief house profile are available
                on request.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </article>
  );
}
