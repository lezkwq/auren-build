import type { Metadata } from 'next';
import { Reveal } from '@/components/ui/Reveal';
import { Accordion } from '@/components/ui/Accordion';
import { PageHeader } from '@/components/layout/PageHeader';

export const metadata: Metadata = {
  title: 'FAQ — AUREN',
  description:
    'Questions we are asked often — on sizing, shipping, materials, and how a small house works.',
};

const groups = [
  {
    heading: 'Ordering',
    items: [
      {
        q: 'How do I place an order?',
        a: 'Add the pieces you would like to your bag and proceed to checkout. For now, orders are confirmed personally over WhatsApp — it lets us answer any question about fit or fabric before the piece is made up and sent.',
      },
      {
        q: 'Do you restock sold-out pieces?',
        a: 'Often, but not always, and never on a fixed schedule. A sold-out piece returns when we can make it correctly again. Some pieces are made once and not repeated. Write to us if you would like to be told when a particular piece returns.',
      },
      {
        q: 'Do you ever run sales?',
        a: 'No. Our prices reflect what each garment costs to make and what it costs to pay the people who make it fairly. Discounting later would only mean we had priced it wrongly to begin with.',
      },
    ],
  },
  {
    heading: 'Fit & sizing',
    items: [
      {
        q: 'How does AUREN sizing run?',
        a: 'Most pieces are cut relaxed or oversized — the fit notes on each product page tell you exactly how that piece is intended to sit, and whether to size up or down. If you are between sizes or unsure, write to us with your measurements and we will guide you.',
      },
      {
        q: 'Can I ask about a piece before ordering?',
        a: 'Please do. A small house can answer questions a large one cannot. Reach us on WhatsApp or by email and we will tell you honestly how a piece fits and wears.',
      },
    ],
  },
  {
    heading: 'Materials & care',
    items: [
      {
        q: 'What fabrics do you use?',
        a: 'Five, and no more: heavyweight organic cotton, undyed merino wool, European linen, English lambswool, and a wool-linen blend for tailoring. We do not use synthetic blends or fabrics whose origin we cannot trace.',
      },
      {
        q: 'How should I care for my pieces?',
        a: 'Each product page lists care for that specific garment. As a rule: wash cold and rarely, dry flat, and let natural fibres rest between wears. Our full guidance lives on the Care page.',
      },
    ],
  },
  {
    heading: 'Shipping & returns',
    items: [
      {
        q: 'Where do you ship?',
        a: 'We ship from Brazil, worldwide. Times and any duties depend on the destination; we confirm both with you personally before an order is finalised.',
      },
      {
        q: 'What is your returns policy?',
        a: 'Unworn pieces may be returned within 30 days of receipt. Because each piece is made in small runs, we ask that you write to us first so we can arrange the return carefully.',
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <article>
      <PageHeader eyebrow="FAQ" title="Questions we are asked often." />

      <section className="bg-cream pb-24 md:pb-32">
        <div className="container-page max-w-2xl mx-auto">
          {groups.map((group, gi) => (
            <Reveal key={group.heading} delay={gi * 0.05}>
              <div className="mb-14 last:mb-0">
                <p className="small-caps-xs text-ink-muted mb-2">
                  {group.heading}
                </p>
                <div>
                  {group.items.map((item) => (
                    <Accordion key={item.q} title={item.q}>
                      <p>{item.a}</p>
                    </Accordion>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream-warm py-20 md:py-28">
        <div className="container-page max-w-prose mx-auto text-center">
          <Reveal>
            <p className="text-body-lg text-ink-soft leading-relaxed italic">
              Still wondering something? Write to us at{' '}
              <a href="mailto:contact@aurenwear" className="link-underline">
                contact@aurenwear
              </a>
              . A person will answer.
            </p>
          </Reveal>
        </div>
      </section>
    </article>
  );
}
