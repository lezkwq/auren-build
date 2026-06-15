import { Reveal } from '@/components/ui/Reveal';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  /** Optional italic standfirst shown below the title. */
  standfirst?: string;
}

/**
 * Editorial page header used across AUREN's institutional pages (Journal,
 * Sustainability, Press, etc.). Keeps the opening of every page visually
 * consistent with the About page: small-caps eyebrow, light serif display
 * title, optional italic standfirst — all inside a prose-width column.
 */
export function PageHeader({ eyebrow, title, standfirst }: PageHeaderProps) {
  return (
    <section className="bg-cream pt-32 pb-16 md:pt-40 md:pb-20">
      <div className="container-page max-w-prose mx-auto">
        <Reveal>
          <p className="small-caps-xs text-ink-muted mb-8">{eyebrow}</p>
          <h1 className="font-serif text-display-md md:text-display-lg font-light leading-tight">
            {title}
          </h1>
          {standfirst && (
            <p className="font-serif text-display-sm font-light italic text-ink-muted leading-relaxed mt-8">
              {standfirst}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
