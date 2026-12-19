import type { Metadata } from 'next';
import { CampaignImage } from '@/components/ui/CampaignImage';
import { Reveal } from '@/components/ui/Reveal';
import { PageHeader } from '@/components/layout/PageHeader';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Stores — AUREN',
  description:
    'AUREN keeps no shops. We sell directly, and we receive visitors at the studio in Gaspar by appointment.',
};

export default function StoresPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Stores"
        title="We keep no shops."
        standfirst="Only a studio, and an open door for those who ask."
      />

      <section className="bg-cream pb-24 md:pb-32">
        <div className="container-page max-w-prose mx-auto">
          <Reveal>
            <div className="space-y-5 text-body-lg text-ink-soft leading-relaxed">
              <p>
                A retail floor adds a markup that has nothing to do with the
                garment — rent, lighting, the cost of being seen. We sell
                directly instead, which is the only reason a piece made this
                slowly can be priced the way it is.
              </p>
              <p>
                But cloth is a material thing, and there are pieces you should
                feel before you choose them. So the studio door is open, by
                appointment, to anyone who would like to come and handle the
                work in daylight.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative h-[50vh] md:h-[65vh] w-full overflow-hidden">
        <CampaignImage
          variant="studio-interior"
          alt="AUREN studio — daylight crossing a quiet concrete room in Gaspar"
          sizes="100vw"
        />
      </section>

      <section className="bg-cream-warm py-24 md:py-32">
        <div className="container-page max-w-prose mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <Reveal>
              <div>
                <p className="small-caps-xs text-ink-muted mb-6">The studio</p>
                <p className="font-serif text-display-sm font-light italic text-ink mb-5 leading-tight">
                  Bela Vista, Gaspar
                </p>
                <div className="space-y-2 text-body-lg text-ink-soft leading-relaxed">
                  <p>Santa Catarina, Brazil</p>
                  <p>At the foot of the Itajaí valley</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div>
                <p className="small-caps-xs text-ink-muted mb-6">Visiting</p>
                <div className="space-y-5 text-body-lg text-ink-soft leading-relaxed">
                  <p>
                    Visits are by appointment, mornings mostly — the room faces
                    east, and that is when the light is worth seeing the cloth in.
                  </p>
                  <p>
                    To arrange a time, write on{' '}
                    <a
                      href={getWhatsAppUrl(
                        'Olá, Leandro! Cheguei pelo AUREN e gostaria de conhecer o estúdio.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline"
                    >
                      WhatsApp
                    </a>{' '}
                    or at{' '}
                    <a
                      href="mailto:contact@aurenwear"
                      className="link-underline"
                    >
                      contact@aurenwear
                    </a>
                    .
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </article>
  );
}
