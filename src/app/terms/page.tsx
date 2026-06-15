import type { Metadata } from 'next';
import { LegalPage, type LegalSection } from '@/components/layout/LegalPage';

export const metadata: Metadata = {
  title: 'Terms — AUREN',
  description: 'The terms on which AUREN sells, ships, and stands behind its garments.',
};

const sections: LegalSection[] = [
  {
    heading: 'Ordering',
    paragraphs: [
      'Placing an order is an offer to buy. An order is confirmed once we have acknowledged it personally and arranged payment and delivery with you. We reserve the right to decline an order — for example, if a piece has sold out between your order and our reply.',
    ],
  },
  {
    heading: 'Prices & payment',
    paragraphs: [
      'Prices are shown in euros and reflect the full cost of making each piece fairly. We do not discount. Any duties or import taxes for your destination are confirmed with you before an order is finalised, and are your responsibility unless we state otherwise.',
    ],
  },
  {
    heading: 'Making & shipping',
    paragraphs: [
      'Because pieces are made in small runs, dispatch times vary by piece. We confirm an honest timeframe with you before you commit. We ship from Brazil worldwide, and pass on the carrier’s tracking once a piece is on its way.',
    ],
  },
  {
    heading: 'Returns',
    paragraphs: [
      'Unworn pieces in original condition may be returned within 30 days of receipt. Please write to us first so we can arrange the return carefully. Once received and checked, we refund the price of the piece; original shipping is non-refundable unless the piece was faulty or sent in error.',
    ],
  },
  {
    heading: 'Faults',
    paragraphs: [
      'We stand behind how our pieces are made. If something is wrong with a garment — a seam, a finish, a fault in the cloth — tell us, and we will repair, replace, or refund it. Natural variation in undyed wool, linen slubs, and the softening of garment-dyed cotton are features of the material, not faults.',
    ],
  },
  {
    heading: 'Contact',
    paragraphs: [
      'These terms are offered in good faith by a small house. If anything here is unclear, write to contact@aurenwear and we will explain it plainly.',
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Terms"
      title="How we sell, and stand behind it."
      updated="May 2026"
      intro="The plain terms on which AUREN sells its garments. We have tried to write them as we would say them."
      sections={sections}
    />
  );
}
