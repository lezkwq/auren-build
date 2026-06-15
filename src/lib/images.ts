import type { ImageVariant } from '@/lib/products';

interface AssetEntry {
  src: string;
  /**
   * object-position override per asset. Source images come in two ratios:
   *   • 16:9 horizontal (1672×941) — campaign and editorial assets
   *   • 4:5 portrait   (1122×1402) — product-on-model shots
   *
   * The horizontal assets need a position override when they're displayed
   * inside portrait product-card or category-card frames. The native-portrait
   * product shots fit those frames cleanly with default centering.
   */
  position?: string;
}

/**
 * Mapping of campaign image variants to their /public paths and recommended
 * object-position values. Filenames in /public/images/ must match exactly.
 *
 * Surface assignments (current as of the visual audit integration):
 *   hero-couple            → homepage hero only
 *   female-solo            → Featured Collection main image
 *   male-solo              → Philosophy section
 *   architectural          → homepage Editorial Pause only
 *   fabric-detail          → Knitwear category card + secondary on knit/cardigan PDPs
 *   flat-lay-tee           → Essentials category card
 *   studio-interior        → About hero
 *   folded-bench           → Tailoring category card
 *   tailoring-detail       → About materials section + secondary on trouser/overshirt PDPs
 *   product-*              → primary image on each product's card and PDP gallery
 */
export const imageAssets: Record<ImageVariant, AssetEntry> = {
  // ─── Campaign & editorial (16:9 horizontal source) ───────────────────────
  'hero-couple': {
    src: '/images/hero-couple.png',
    position: 'center 30%',
  },
  'female-solo': {
    src: '/images/female-solo.png',
    position: '70% center',
  },
  'male-solo': {
    src: '/images/male-solo.png',
    position: 'center center',
  },
  architectural: {
    src: '/images/architectural.png',
    position: '70% 60%',
  },
  'fabric-detail': {
    src: '/images/fabric-detail.png',
    position: 'center center',
  },
  'flat-lay-tee': {
    src: '/images/flat-lay-tee.png',
    position: 'center center',
  },
  'studio-interior': {
    src: '/images/studio-interior.png',
    // Composition has the bench right of center, light shaft left;
    // for full-bleed display use default centering. For portrait crops,
    // bias slightly right to keep the bench in frame.
    position: '60% center',
  },
  'folded-bench': {
    src: '/images/folded-bench.png',
    // Stack of folded garments sits in the lower-left third of the frame.
    // Pull the crop left so the stack survives portrait card aspect ratios.
    position: '30% 60%',
  },
  'tailoring-detail': {
    src: '/images/tailoring-detail.png',
    // Pleat and button are on the right two-thirds of the frame.
    position: '60% center',
  },

  // ─── Product-on-model (4:5 portrait native, no override needed) ──────────
  'product-cotton-tee': {
    src: '/images/product-cotton-tee.png',
    position: 'center center',
  },
  'product-ribbed-knit': {
    src: '/images/product-ribbed-knit.png',
    position: 'center center',
  },
  'product-pleated-trouser': {
    src: '/images/product-pleated-trouser.png',
    // Frame is waist-down, subject centered.
    position: 'center center',
  },
  'product-linen-overshirt': {
    src: '/images/product-linen-overshirt.png',
    position: 'center center',
  },
  'product-cable-cardigan': {
    src: '/images/product-cable-cardigan.png',
    position: 'center center',
  },
  'product-wide-leg-trouser': {
    src: '/images/product-wide-leg-trouser.png',
    position: 'center center',
  },

  // ─── Capsule expansion (4 new product-on-model shots, 4:5 native portrait) ─
  'product-longsleeve-tee': {
    src: '/images/product-longsleeve-tee.png',
    position: 'center center',
  },
  'product-merino-crewneck': {
    src: '/images/product-merino-crewneck.png',
    position: 'center center',
  },
  'product-womens-overshirt': {
    src: '/images/product-womens-overshirt.png',
    position: 'center center',
  },
  'product-mens-pleated-trouser': {
    src: '/images/product-mens-pleated-trouser.png',
    position: 'center center',
  },

  // ─── Editorial hover/detail slots (PLACEHOLDER) ──────────────────────────
  // Temporarily mapped to each product's own on-model shot so the hover is
  // structurally consistent across all 10 products without breaking the
  // palette (no shared/borrowed close-ups — that was the bug we removed).
  // When the final tactile close-up is generated, change ONLY the `src`
  // below to e.g. '/images/detail-cotton-tee.png'. No other code changes.
  'detail-cotton-tee': {
    src: '/images/detail-cotton-tee.png',
    position: 'center center',
  },
  'detail2-cotton-tee': {
    src: '/images/detail2-cotton-tee.png',
    position: 'center center',
  },
  'detail-linen-overshirt': {
    src: '/images/detail-linen-overshirt.png',
    position: 'center center',
  },
  'detail-cable-cardigan': {
    src: '/images/detail-cable-cardigan.png',
    position: 'center center',
  },
  'detail-wide-leg-trouser': {
    src: '/images/detail-wide-leg-trouser.png',
    position: 'center center',
  },
  'detail-longsleeve-tee': {
    src: '/images/detail-longsleeve-tee.png',
    position: 'center center',
  },
  'detail-merino-crewneck': {
    src: '/images/detail-merino-crewneck.png',
    position: 'center center',
  },
  'detail-womens-overshirt': {
    src: '/images/detail-womens-overshirt.png',
    position: 'center center',
  },
  'detail-mens-pleated-trouser': {
    src: '/images/detail-mens-pleated-trouser.png',
    position: 'center center',
  },
};
