import type { Metadata } from 'next';
import { Reveal } from '@/components/ui/Reveal';
import { PageHeader } from '@/components/layout/PageHeader';

export const metadata: Metadata = {
  title: 'Contact — AUREN',
  description:
    'A small house answers its own messages. Write to us — we respond within a day or two, always thoughtfully.',
};

const channels = [
  {
    label: 'Email',
    value: 'contact@aurenwear',
    href: 'mailto:contact@aurenwear',
    note: 'For orders, enquiries, press, and anything considered.',
  },
  {
    label: 'WhatsApp',
    value: '+55 47 99155-7148',
    href: 'https://wa.me/5547991557148?text=Ol%C3%A1%2C%20Leandro!%20Cheguei%20pelo%20AUREN%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.',
    note: 'The fastest way to reach us about a piece or a visit.',
  },
  {
    label: 'Instagram',
    value: '@leandrorosa',
    href: 'https://instagram.com/leandrorosa.st',
    note: 'Where the studio shares its slower work.',
  },
];

export default function ContactPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Contact"
        title="A small house answers its own messages."
        standfirst="We respond within a day or two — never immediately, always thoughtfully."
      />

      <section className="bg-cream pb-24 md:pb-32">
        <div className="container-page max-w-prose mx-auto">
          <div className="border-t border-border">
            {channels.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.05}>
                <div className="grid grid-cols-1 md:grid-cols-[10rem_1fr] gap-2 md:gap-8 py-8 border-b border-border">
                  <p className="small-caps-xs text-ink-muted pt-1">{c.label}</p>
                  <div>
                    <a
                      href={c.href}
                      target={c.href.startsWith('http') ? '_blank' : undefined}
                      rel={
                        c.href.startsWith('http')
                          ? 'noopener noreferrer'
                          : undefined
                      }
                      className="font-serif text-display-sm font-light text-ink link-underline leading-tight"
                    >
                      {c.value}
                    </a>
                    <p className="text-body text-ink-soft leading-relaxed mt-3">
                      {c.note}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-warm py-24 md:py-32">
        <div className="container-page max-w-prose mx-auto">
          <Reveal>
            <p className="small-caps-xs text-ink-muted mb-6">The studio</p>
            <div className="space-y-5 text-body-lg text-ink-soft leading-relaxed">
              <p>
                AUREN is designed in Bela Vista, Gaspar — in the Itajaí valley,
                in the south of Brazil. Visits are by appointment; see{' '}
                <a href="/stores" className="link-underline">
                  Stores
                </a>{' '}
                to arrange a time.
              </p>
              <p>We work in daylight, and we answer in our own time. The pace is the point.</p>
            </div>
          </Reveal>
        </div>
      </section>
    </article>
  );
}
