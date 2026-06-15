import { Reveal } from '@/components/ui/Reveal';
import { PageHeader } from '@/components/layout/PageHeader';

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

interface LegalPageProps {
  eyebrow: string;
  title: string;
  updated: string;
  intro?: string;
  sections: LegalSection[];
}

/**
 * Shared layout for AUREN's legal/utility pages (Privacy, Terms,
 * Accessibility). Keeps them visually quieter than editorial pages —
 * narrow column, small-caps section headings, generous leading — while
 * still reading as part of the same house.
 */
export function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
}: LegalPageProps) {
  return (
    <article>
      <PageHeader eyebrow={eyebrow} title={title} />

      <section className="bg-cream pb-24 md:pb-32">
        <div className="container-page max-w-prose mx-auto">
          <Reveal>
            <p className="small-caps-xs text-ink-faint mb-12">
              Last updated · {updated}
            </p>
            {intro && (
              <p className="text-body-lg text-ink-soft leading-relaxed mb-14">
                {intro}
              </p>
            )}
          </Reveal>

          <div className="space-y-12">
            {sections.map((section, i) => (
              <Reveal key={section.heading} delay={i * 0.03}>
                <div>
                  <h2 className="small-caps text-ink mb-5">{section.heading}</h2>
                  <div className="space-y-4 text-body text-ink-soft leading-relaxed">
                    {section.paragraphs.map((p, pi) => (
                      <p key={pi}>{p}</p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
