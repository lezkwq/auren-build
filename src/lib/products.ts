import type { Product } from '@/types/product';

/**
 * Image-variant strings map to entries in lib/images.ts. Each variant points
 * to a specific file in /public/images/. The campaign images are 16:9 horizontal
 * (1672×941). The product-on-model images are native 4:5 portrait (1122×1402)
 * and don't need object-position adjustments — they fit product card frames
 * exactly.
 */
export type ImageVariant =
  // Campaign / editorial — 16:9 horizontal
  | 'hero-couple'
  | 'female-solo'
  | 'male-solo'
  | 'architectural'
  | 'fabric-detail'
  | 'flat-lay-tee'
  | 'studio-interior'    // About hero (replaces architectural reuse)
  | 'folded-bench'       // Tailoring category card (replaces architectural reuse)
  | 'tailoring-detail'   // About materials section + tailoring product PDPs
  // Product-on-model — 4:5 portrait
  | 'product-cotton-tee'
  | 'product-ribbed-knit'
  | 'product-pleated-trouser'
  | 'product-linen-overshirt'
  | 'product-cable-cardigan'
  | 'product-wide-leg-trouser'
  // New (capsule expansion: men's + women's collections)
  | 'product-longsleeve-tee'
  | 'product-merino-crewneck'
  | 'product-womens-overshirt'
  | 'product-mens-pleated-trouser'
  // ─── Editorial hover/detail slots (PLACEHOLDER) ──────────────────────────
  // Each points to its product's primary on-model shot for now, so the hover
  // system is structurally complete across all 10 products. Swap the src in
  // lib/images.ts to the final tactile close-up when the asset is generated.
  // ribbed-knit and pleated-trouser already use real detail shots
  // (fabric-detail / tailoring-detail) and are intentionally NOT listed here.
  | 'detail-cotton-tee'
  | 'detail2-cotton-tee'
  | 'detail-linen-overshirt'
  | 'detail-cable-cardigan'
  | 'detail-wide-leg-trouser'
  | 'detail-longsleeve-tee'
  | 'detail-merino-crewneck'
  | 'detail-womens-overshirt'
  | 'detail-mens-pleated-trouser';

export interface ProductWithVariants extends Product {
  imageVariants: ImageVariant[];
}

export const products: ProductWithVariants[] = [
  {
    slug: 'heavyweight-cotton-tee',
    name: 'The AUREN tee',
    category: 'essentials',
    gender: 'unisex',
    price: 115,
    currency: 'EUR',
    images: ['/images/product-cotton-tee.png'],
    imageVariants: [
      'product-cotton-tee',
      'flat-lay-tee',
      'detail-cotton-tee',
      'detail2-cotton-tee',
    ],
    shortDescription:
      'The signature tee of the house. Heavyweight organic cotton cut for an oversized fit, with a high crew neck, dropped shoulder, and the AUREN wordmark embroidered tone-on-tone at the chest.',
    story:
      'The piece the house returns to. Made in Portugal from 280gsm organic cotton, woven on slow looms in Porto and garment-dyed in warm off-white for a softened, lived-in finish. The wordmark is embroidered tone-on-tone — present in the cloth, never on top of it.',
    materials: ['100% organic cotton, 280gsm', 'Garment-dyed in Portugal'],
    fit: 'Oversized. Drops one size below natural shoulder. Size up for a relaxed fit.',
    care: ['Wash cold with similar colours', 'Tumble dry low', 'Iron warm, inside out'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Off-white', hex: '#F4EFE7' },
      { name: 'Sand', hex: '#C4B099' },
      { name: 'Ink', hex: '#1C1815' },
    ],
    inStock: true,
  },
  {
    slug: 'ribbed-wool-knit',
    name: 'Ribbed wool knit sweater',
    category: 'knitwear',
    gender: 'men',
    price: 295,
    currency: 'EUR',
    images: ['/images/product-ribbed-knit.png', '/images/fabric-detail.png'],
    imageVariants: ['product-ribbed-knit', 'fabric-detail'],
    shortDescription:
      'A heavyweight ribbed knit in pure merino wool, with a relaxed crew neck and dropped shoulder.',
    story:
      'Knitted in a small mill in Biella, Italy, from undyed merino sourced from a single estate. Each piece takes four hours to finish.',
    materials: ['100% merino wool', 'Knitted in Biella, Italy'],
    fit: 'Relaxed. True to size. Hangs softly from the shoulder.',
    care: ['Hand wash cold or dry clean', 'Lay flat to dry', 'Steam to refresh'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Espresso', hex: '#3D2E26' },
      { name: 'Stone', hex: '#8A847C' },
    ],
    inStock: true,
  },
  {
    slug: 'pleated-tailored-trouser',
    name: 'Pleated tailored trouser',
    category: 'tailoring',
    gender: 'women',
    price: 225,
    currency: 'EUR',
    images: ['/images/product-pleated-trouser.png', '/images/tailoring-detail.png'],
    imageVariants: ['product-pleated-trouser', 'tailoring-detail'],
    shortDescription:
      'A high-waisted pleated trouser in soft wool blend, cut for a relaxed leg with a clean drape.',
    story:
      'Tailored in northern Portugal from a wool-linen blend that softens with every wear.',
    materials: ['68% wool, 32% linen', 'Made in Portugal'],
    fit: 'High-waisted, relaxed leg. Sits at the natural waist.',
    care: ['Dry clean only', 'Steam to refresh', 'Hang on a wide hanger'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Sand', hex: '#C4B099' },
      { name: 'Ink', hex: '#1C1815' },
    ],
    inStock: true,
  },
  {
    slug: 'linen-overshirt',
    name: 'Linen overshirt',
    category: 'essentials',
    gender: 'men',
    price: 165,
    currency: 'EUR',
    images: ['/images/product-linen-overshirt.png'],
    imageVariants: ['product-linen-overshirt', 'detail-linen-overshirt'],
    shortDescription: 'An unstructured overshirt in heavyweight linen, cut for layering.',
    story: 'Woven from Belgian flax and finished by hand at a small atelier in Porto.',
    materials: ['100% European linen', 'Made in Portugal'],
    fit: 'Relaxed. Designed to be worn open over a t-shirt.',
    care: [
      'Wash cold',
      'Line dry',
      'Iron warm if desired (linen is meant to wrinkle)',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Off-white', hex: '#F4EFE7' },
      { name: 'Olive', hex: '#6B6B5C' },
    ],
    inStock: true,
  },
  {
    slug: 'cable-knit-cardigan',
    name: 'Cable-knit cardigan',
    category: 'knitwear',
    gender: 'women',
    price: 345,
    currency: 'EUR',
    images: ['/images/product-cable-cardigan.png'],
    imageVariants: ['product-cable-cardigan', 'detail-cable-cardigan'],
    shortDescription:
      'A heavy cable cardigan in undyed lambswool, finished with horn buttons.',
    story:
      'Hand-finished in a family mill in Yorkshire that has been knitting since 1908.',
    materials: ['100% lambswool', 'Horn buttons', 'Made in England'],
    fit: 'Oversized. Sits below the hip.',
    care: ['Hand wash or dry clean', 'Lay flat to dry'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Espresso', hex: '#3D2E26' },
      { name: 'Oat', hex: '#D4C8B5' },
    ],
    inStock: false,
  },
  {
    slug: 'wide-leg-linen-trouser',
    name: 'Wide-leg linen trouser',
    category: 'tailoring',
    gender: 'women',
    price: 195,
    currency: 'EUR',
    images: ['/images/product-wide-leg-trouser.png'],
    imageVariants: ['product-wide-leg-trouser', 'detail-wide-leg-trouser'],
    shortDescription: 'A wide-leg trouser in pure linen, with a soft drawstring waist.',
    story: 'Made from heavyweight Belgian linen that softens with each wash.',
    materials: ['100% European linen', 'Made in Portugal'],
    fit: 'Wide leg, drawstring waist. Relaxed.',
    care: ['Wash cold', 'Line dry', 'Iron warm if desired'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Sand', hex: '#C4B099' },
      { name: 'Ink', hex: '#1C1815' },
    ],
    inStock: true,
  },
  // ─── Capsule expansion: 4 new products to balance Men's and Women's collections ───
  {
    slug: 'longsleeve-heavyweight-tee',
    name: 'Long-sleeve heavyweight t-shirt',
    category: 'essentials',
    gender: 'unisex',
    price: 105,
    currency: 'EUR',
    images: ['/images/product-longsleeve-tee.png'],
    imageVariants: ['product-longsleeve-tee', 'detail-longsleeve-tee'],
    shortDescription:
      'A long-sleeve cut from the same heavyweight 280gsm organic cotton as our t-shirt. Oversized fit, dropped shoulder, high crew neck.',
    story:
      'Made in Portugal from the same 280gsm organic cotton as our short-sleeve t-shirt, woven on slow looms in Porto. Garment-dyed for a softened, lived-in finish. The piece for the months when short sleeves are too few.',
    materials: ['100% organic cotton, 280gsm', 'Garment-dyed in Portugal'],
    fit: 'Oversized. Drops one size below natural shoulder. Same fit as our short-sleeve.',
    care: ['Wash cold with similar colours', 'Tumble dry low', 'Iron warm, inside out'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Off-white', hex: '#F4EFE7' },
      { name: 'Ink', hex: '#1C1815' },
    ],
    inStock: true,
  },
  {
    slug: 'fine-merino-crewneck',
    name: 'Fine merino crewneck',
    category: 'knitwear',
    gender: 'men',
    price: 245,
    currency: 'EUR',
    images: ['/images/product-merino-crewneck.png'],
    imageVariants: ['product-merino-crewneck', 'detail-merino-crewneck'],
    shortDescription:
      'A fine-gauge crewneck in undyed merino wool. Smooth knit, close fit. For the months when ribbed knitwear is too much.',
    story:
      'Knitted on a 14-gauge frame at the same Biella mill as our heavier ribbed wool, from undyed merino sourced from a single estate. Smooth surface, dense hand, light enough to layer beneath an overshirt.',
    materials: ['100% merino wool, 14-gauge', 'Knitted in Biella, Italy'],
    fit: 'Close, true to size. Hangs naturally from the shoulder.',
    care: ['Hand wash cold or dry clean', 'Lay flat to dry', 'Steam to refresh'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Oat', hex: '#D4C8B5' },
      { name: 'Charcoal', hex: '#3D3833' },
    ],
    inStock: true,
  },
  {
    slug: 'womens-linen-overshirt',
    name: 'Linen overshirt — women\'s cut',
    category: 'essentials',
    gender: 'women',
    price: 175,
    currency: 'EUR',
    images: ['/images/product-womens-overshirt.png'],
    imageVariants: ['product-womens-overshirt', 'detail-womens-overshirt'],
    shortDescription:
      'A women\'s cut of our linen overshirt. Slightly shorter through the body, finer at the collar. Same heavyweight Belgian linen, same Porto atelier.',
    story:
      'Made from the same heavyweight Belgian linen as our men\'s overshirt, finished in the same Porto atelier — but adjusted for a woman\'s frame. A touch shorter through the body, slightly narrower through the shoulder, a finer collar.',
    materials: ['100% European linen', 'Made in Portugal'],
    fit: 'Relaxed. Designed to be worn open over a t-shirt or buttoned with a trouser.',
    care: [
      'Wash cold',
      'Line dry',
      'Iron warm if desired (linen is meant to wrinkle)',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Warm sand', hex: '#C4B099' },
      { name: 'Off-white', hex: '#F4EFE7' },
    ],
    inStock: true,
  },
  {
    slug: 'mens-pleated-tailored-trouser',
    name: 'Pleated tailored trouser — men\'s cut',
    category: 'tailoring',
    gender: 'men',
    price: 245,
    currency: 'EUR',
    images: ['/images/product-mens-pleated-trouser.png'],
    imageVariants: ['product-mens-pleated-trouser', 'detail-mens-pleated-trouser'],
    shortDescription:
      'A men\'s tailored trouser in our wool-linen blend. Lower rise, single front pleat, wider through the leg. Sits as a counterpart to our women\'s pleated trouser.',
    story:
      'Tailored in northern Portugal from the same wool-linen blend as our women\'s pleated trouser, cut to men\'s proportions. Lower rise, single front pleat, wider relaxed leg. The fabric softens with every wear.',
    materials: ['68% wool, 32% linen', 'Made in Portugal'],
    fit: 'Mid-rise, single front pleat, relaxed wider leg. Sits at the natural waist.',
    care: ['Dry clean only', 'Steam to refresh', 'Hang on a wide hanger'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Charcoal', hex: '#3D3833' },
      { name: 'Warm brown', hex: '#5D4438' },
    ],
    inStock: true,
  },
];

export function getProduct(slug: string): ProductWithVariants | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(
  slug: string,
  count = 3
): ProductWithVariants[] {
  const current = getProduct(slug);
  if (!current) return products.slice(0, count);
  return products
    .filter((p) => p.slug !== slug && p.category === current.category)
    .slice(0, count)
    .concat(
      products.filter((p) => p.slug !== slug && p.category !== current.category)
    )
    .slice(0, count);
}
