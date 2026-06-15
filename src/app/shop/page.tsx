import Link from 'next/link';
import type { Metadata } from 'next';
import {
  products,
  type ProductWithVariants,
} from '@/lib/products';
import type { Category, Gender } from '@/types/product';
import { ProductGrid } from '@/components/product/ProductGrid';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Shop',
  description:
    'The AUREN collection — knitwear, tailoring, and essentials, slowly made.',
};

const GENDERS: Gender[] = ['women', 'men'];
const CATEGORIES: Category[] = ['knitwear', 'tailoring', 'essentials'];

/**
 * Resolve the URL `?category=` value into either a gender or a category filter,
 * or `null` if it's missing/invalid (treated as "all"). Gender takes precedence
 * because the parameter name is reused — this preserves backward-compat with
 * existing nav and footer links that point at /shop?category=women etc.
 */
function resolveFilter(value: string | undefined):
  | { kind: 'gender'; value: Gender }
  | { kind: 'category'; value: Category }
  | null {
  if (!value) return null;
  if ((GENDERS as readonly string[]).includes(value)) {
    return { kind: 'gender', value: value as Gender };
  }
  if ((CATEGORIES as readonly string[]).includes(value)) {
    return { kind: 'category', value: value as Category };
  }
  return null;
}

/**
 * Filter products. For gender filters, unisex products always appear too —
 * that's what unisex means. For category filters, all products of that
 * category appear regardless of gender.
 */
function filterProducts(
  filter: ReturnType<typeof resolveFilter>
): ProductWithVariants[] {
  if (!filter) return products;
  if (filter.kind === 'gender') {
    return products.filter(
      (p) => p.gender === filter.value || p.gender === 'unisex'
    );
  }
  return products.filter((p) => p.category === filter.value);
}

/**
 * Within a filtered slice, reorder products so visually similar shots
 * (waist-down trousers, or two knits worn by the same model) don't sit
 * directly adjacent in the grid. This is a small flow improvement, not
 * a feature — it operates on the existing product data only.
 */
function balanceGridOrder(
  list: ProductWithVariants[]
): ProductWithVariants[] {
  // Stable interleave by category — knitwear / tailoring / essentials in rotation.
  // Within each category, preserve the original data order.
  const buckets: Record<Category, ProductWithVariants[]> = {
    knitwear: [],
    tailoring: [],
    essentials: [],
  };
  for (const p of list) buckets[p.category].push(p);

  const ordered: ProductWithVariants[] = [];
  while (
    buckets.knitwear.length ||
    buckets.tailoring.length ||
    buckets.essentials.length
  ) {
    const k = buckets.knitwear.shift();
    const t = buckets.tailoring.shift();
    const e = buckets.essentials.shift();
    if (k) ordered.push(k);
    if (t) ordered.push(t);
    if (e) ordered.push(e);
  }
  return ordered;
}

const headingFor = (
  filter: ReturnType<typeof resolveFilter>
): { eyebrow: string; title: string } => {
  if (!filter) return { eyebrow: 'Shop', title: 'The collection.' };
  if (filter.kind === 'gender') {
    return filter.value === 'women'
      ? { eyebrow: 'Shop / Women', title: 'For her.' }
      : { eyebrow: 'Shop / Men', title: 'For him.' };
  }
  // category
  const labels: Record<Category, string> = {
    knitwear: 'Knitwear.',
    tailoring: 'Tailoring.',
    essentials: 'Essentials.',
  };
  return { eyebrow: 'Shop', title: labels[filter.value] };
};

const inPageCategoryFilters: Array<{ label: string; slug: Category | 'all' }> = [
  { label: 'All', slug: 'all' },
  { label: 'Knitwear', slug: 'knitwear' },
  { label: 'Tailoring', slug: 'tailoring' },
  { label: 'Essentials', slug: 'essentials' },
];

export default function ShopPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const filter = resolveFilter(searchParams.category);
  const displayed = balanceGridOrder(filterProducts(filter));
  const { eyebrow, title } = headingFor(filter);

  // The in-page filter row only shows category filters, never gender.
  // Gender filters are reached via top nav and footer; the filter row
  // stays visually quiet. When a gender filter is active, "All" is
  // highlighted as the implicit current scope within that gender.
  const activeCategorySlug: Category | 'all' =
    filter?.kind === 'category' ? filter.value : 'all';

  // When a gender filter is active, the in-page category filter links
  // need to preserve gender context. e.g. on /shop?category=women,
  // clicking "Knitwear" should stay in women's; we use a separate URL
  // pattern to express that. For now we route those clicks back to
  // the category-only view because the spec asked for no redesign —
  // the filter row's existing behaviour is unchanged.
  const buildHref = (slug: Category | 'all') =>
    slug === 'all' ? '/shop' : `/shop?category=${slug}`;

  return (
    <div className="container-page pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="mb-16 md:mb-24">
        <p className="small-caps-xs text-ink-muted mb-3">{eyebrow}</p>
        <h1 className="font-serif text-display-md md:text-display-lg font-light mb-12">
          {title}
        </h1>

        {/* Category filter — quiet text links, no pills */}
        <nav
          aria-label="Filter by category"
          className="flex flex-wrap items-baseline gap-x-8 gap-y-3"
        >
          {inPageCategoryFilters.map((cat) => {
            const isActive = activeCategorySlug === cat.slug;
            return (
              <Link
                key={cat.slug}
                href={buildHref(cat.slug)}
                className={cn(
                  'small-caps transition-colors duration-300',
                  isActive ? 'text-ink link-underline' : 'text-ink-muted hover:text-ink'
                )}
                aria-current={isActive ? 'page' : undefined}
              >
                {cat.label}
              </Link>
            );
          })}
        </nav>

        <p className="small-caps-xs text-ink-muted mt-8">
          {displayed.length} {displayed.length === 1 ? 'piece' : 'pieces'}
        </p>
      </div>

      <ProductGrid products={displayed} />
    </div>
  );
}
