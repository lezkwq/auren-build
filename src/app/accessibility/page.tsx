import type { Metadata } from 'next';
import { LegalPage, type LegalSection } from '@/components/layout/LegalPage';

export const metadata: Metadata = {
  title: 'Accessibility — AUREN',
  description:
    'AUREN’s commitment to a site that everyone can read, navigate, and use.',
};

const sections: LegalSection[] = [
  {
    heading: 'Our intent',
    paragraphs: [
      'A quiet site should also be a usable one. We aim to meet the WCAG 2.1 AA guidelines, and to build pages that work with a keyboard, with a screen reader, and at the text size you need.',
    ],
  },
  {
    heading: 'What we do',
    paragraphs: [
      'We write meaningful text for our images, keep a clear and consistent heading structure, and hold our colours — cream, ink, and stone — to legible contrast. Interactive elements can be reached and operated by keyboard, and we respect your system’s reduced-motion setting.',
    ],
  },
  {
    heading: 'Where we fall short',
    paragraphs: [
      'We are a small house and the site is always being refined. Some pages will be more polished than others, and we would rather admit that than claim otherwise. If something is hard to use, that is useful for us to know.',
    ],
  },
  {
    heading: 'Tell us',
    paragraphs: [
      'If any part of this site is difficult for you to read or use, write to contact@aurenwear with what you encountered and the device or assistive technology you were using. We will do our best to put it right, and to send you what you needed in the meantime.',
    ],
  },
];

export default function AccessibilityPage() {
  return (
    <LegalPage
      eyebrow="Accessibility"
      title="A site everyone can use."
      updated="May 2026"
      intro="We want AUREN to be read and used by everyone, regardless of how they browse. This is what we aim for, and how to reach us when we miss."
      sections={sections}
    />
  );
}
