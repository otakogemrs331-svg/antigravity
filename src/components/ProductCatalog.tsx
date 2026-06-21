"use client";

import React, { useMemo, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "./icons";

export interface DatabaseProduct {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  stock: number;
  category_id: string | null;
  theme_tags: string[] | null;
  images: string[] | null;
  created_at: string;
  updated_at: string;
}

export interface DatabaseCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  created_at: string;
}

interface ProductCatalogProps {
  initialProducts: DatabaseProduct[];
  initialCategories: DatabaseCategory[];
}

// Curated luxury fallback items matching both high-fashion aesthetics and the user's specific theme filter requests
const FALLBACK_PRODUCTS: DatabaseProduct[] = [
  {
    id: "fallback-1",
    name: "L'Atelier Trail-Reading Trench",
    slug: "trail-reading-trench",
    description: "An ultra-lightweight, weather-resistant silk-blend trench coat featuring a structural internal spine and a hidden book holster. Tailored for literary journeys in high altitude.",
    price: 2450,
    stock: 5,
    category_id: "cat-couture",
    theme_tags: ["Trail Reading", "Couture", "Silk"],
    images: ["/luxury_couture.png"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "fallback-2",
    name: "Cosmic Survival Chronometer",
    slug: "cosmic-survival-chronometer",
    description: "A high-complication automatic watch equipped with a mechanical solar compass, carbon-fiber outer cage, and a 72-hour power reserve. Engineered for survival in extreme wilderness.",
    price: 18900,
    stock: 3,
    category_id: "cat-horology",
    theme_tags: ["Survival", "Horology", "Gold"],
    images: ["/luxury_horology.png"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "fallback-3",
    name: "Deep Woods Linen Smock",
    slug: "deep-woods-linen-smock",
    description: "Artisan organic linen smock dyed with forest moss extracts. Offers a signature boxy structural fit, reinforcing the core Antigravity weightless silhouette.",
    price: 1650,
    stock: 12,
    category_id: "cat-couture",
    theme_tags: ["Deep Woods", "Couture", "Linen"],
    images: ["/luxury_hero.png"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "fallback-4",
    name: "Alpine Reading Cloak",
    slug: "alpine-reading-cloak",
    description: "Heavyweight double-faced cashmere reading cloak with deep side pockets built for hardcover editions and draft coordinates.",
    price: 3800,
    stock: 4,
    category_id: "cat-couture",
    theme_tags: ["Trail Reading", "Couture", "Cashmere"],
    images: ["/luxury_couture.png"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "fallback-5",
    name: "Aero-Explorer Survival Compass",
    slug: "aero-explorer-compass",
    description: "A precision magnetic navigation pendant hand-finished in 18k metallic gold. A luxurious talisman for deep woods orientations.",
    price: 4200,
    stock: 7,
    category_id: "cat-horology",
    theme_tags: ["Survival", "Horology", "Gold"],
    images: ["/luxury_horology.png"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
];

const FALLBACK_CATEGORIES: DatabaseCategory[] = [
  {
    id: "cat-couture",
    name: "Couture Atelier",
    slug: "couture",
    description: "Bespoke garments and fabrics",
    created_at: new Date().toISOString(),
  },
  {
    id: "cat-horology",
    name: "Fine Horology",
    slug: "horology",
    description: "Master watchmaking dials",
    created_at: new Date().toISOString(),
  }
];

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  initialProducts,
  initialCategories,
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  // Determine whether to use live database results or curate the fallback catalog
  const useFallback = initialProducts.length === 0;
  const products = useFallback ? FALLBACK_PRODUCTS : initialProducts;
  const categories = useFallback ? FALLBACK_CATEGORIES : initialCategories;

  // Active filter params
  const activeCategorySlug = searchParams.get("category");
  const activeTag = searchParams.get("tag");

  // Map category IDs to slugs for clean filtering
  const categoryMap = useMemo(() => {
    const map: Record<string, string> = {};
    categories.forEach((cat) => {
      map[cat.id] = cat.slug;
    });
    return map;
  }, [categories]);

  // Extract all unique theme tags across our active catalog for filter UI mapping
  const uniqueTags = useMemo(() => {
    const tags = new Set<string>();
    products.forEach((p) => {
      p.theme_tags?.forEach((t) => tags.add(t));
    });
    return Array.from(tags);
  }, [products]);

  // Zero-flicker filtering logic computed instantly in-memory
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter check
      if (activeCategorySlug) {
        const productCatSlug = p.category_id ? categoryMap[p.category_id] : null;
        if (productCatSlug !== activeCategorySlug && p.category_id !== activeCategorySlug) {
          return false;
        }
      }
      // Tag filter check
      if (activeTag) {
        if (!p.theme_tags || !p.theme_tags.includes(activeTag)) {
          return false;
        }
      }
      return true;
    });
  }, [products, activeCategorySlug, activeTag, categoryMap]);

  // Safely trigger routing transitions with react transition wrappers
  const updateFilters = (categorySlug: string | null, tag: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (categorySlug) {
      params.set("category", categorySlug);
    } else if (categorySlug === null) {
      params.delete("category");
    }

    if (tag) {
      params.set("tag", tag);
    } else if (tag === null) {
      params.delete("tag");
    }

    startTransition(() => {
      router.push(`/products?${params.toString()}`, { scroll: false });
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
      {/* Page Header */}
      <div className="mb-16 text-center lg:text-left">
        <span className="text-[10px] tracking-[0.45em] text-luxury-gold font-semibold uppercase block mb-3">
          Maison Storefront
        </span>
        <h1 className="text-3xl md:text-5xl font-serif font-light tracking-[0.2em] text-luxury-cream">
          THE CATALOGUE
        </h1>
        <p className="text-xs text-luxury-linen/60 tracking-widest mt-4 max-w-lg leading-relaxed font-light">
          Acquire select collections tailored with cosmological fabrics and haute horology calibers.
        </p>
      </div>

      {/* Grid Layout: Filter Sidebar & Listing Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-16">
        
        {/* Sidebar Filters */}
        <div className="space-y-10 lg:sticky lg:top-36 h-fit bg-luxury-midnight z-10">
          
          {/* Category Filters */}
          <div>
            <h3 className="text-xs tracking-[0.2em] font-sans font-bold text-luxury-gold uppercase pb-3 border-b border-luxury-gold/10 mb-5">
              COLLECTION GENRE
            </h3>
            <div className="flex flex-wrap lg:flex-col gap-2.5">
              <button
                onClick={() => updateFilters(null, activeTag)}
                className={`text-left text-xs tracking-widest py-1.5 px-3 rounded-none uppercase transition-all duration-300 font-medium ${
                  !activeCategorySlug
                    ? "bg-luxury-gold text-luxury-midnight font-bold px-4"
                    : "text-luxury-linen hover:text-luxury-gold bg-transparent"
                }`}
              >
                ALL COLLECTIONS
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => updateFilters(cat.slug, activeTag)}
                  className={`text-left text-xs tracking-widest py-1.5 px-3 rounded-none uppercase transition-all duration-300 ${
                    activeCategorySlug === cat.slug
                      ? "bg-luxury-gold text-luxury-midnight font-bold px-4"
                      : "text-luxury-linen hover:text-luxury-gold bg-transparent"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Tag Theme Filters */}
          <div>
            <h3 className="text-xs tracking-[0.2em] font-sans font-bold text-luxury-gold uppercase pb-3 border-b border-luxury-gold/10 mb-5">
              OUTDOOR THEMES
            </h3>
            <div className="flex flex-wrap lg:flex-col gap-2.5">
              <button
                onClick={() => updateFilters(activeCategorySlug, null)}
                className={`text-left text-xs tracking-widest py-1.5 px-3 rounded-none uppercase transition-all duration-300 font-medium ${
                  !activeTag
                    ? "bg-luxury-gold text-luxury-midnight font-bold px-4"
                    : "text-luxury-linen hover:text-luxury-gold bg-transparent"
                }`}
              >
                ALL THEMES
              </button>
              {uniqueTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => updateFilters(activeCategorySlug, tag)}
                  className={`text-left text-xs tracking-widest py-1.5 px-3 rounded-none uppercase transition-all duration-300 ${
                    activeTag === tag
                      ? "bg-luxury-gold text-luxury-midnight font-bold px-4"
                      : "text-luxury-linen hover:text-luxury-gold bg-transparent"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Reset Filters CTA */}
          {(activeCategorySlug || activeTag) && (
            <button
              onClick={() => updateFilters(null, null)}
              className="text-[10px] tracking-[0.3em] text-luxury-gold hover:text-luxury-gold-light transition-colors font-bold uppercase block w-full py-3 border border-dashed border-luxury-gold/20 hover:border-luxury-gold text-center"
            >
              CLEAR ALL FILTERS
            </button>
          )}
        </div>

        {/* Catalog Items Grid */}
        <div className="lg:col-span-3">
          {isPending ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-pulse">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-[4/5] bg-luxury-gold/5 border border-luxury-gold/10" />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-24 text-center border border-dashed border-luxury-gold/10 px-8">
              <p className="text-sm font-serif italic text-luxury-linen">
                No bespoke collections correspond to your selection.
              </p>
              <button
                onClick={() => updateFilters(null, null)}
                className="mt-6 text-xs tracking-[0.2em] bg-luxury-gold text-luxury-midnight px-6 py-2.5 font-bold uppercase"
              >
                RESET CATALOGUE
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {filteredProducts.map((p, idx) => (
                <div
                  key={p.id}
                  className="group flex flex-col justify-between border border-luxury-gold/5 bg-luxury-gold/[0.01] hover:border-luxury-gold/20 p-4 transition-all duration-500 hover:shadow-[0_8px_30px_rgba(212,175,55,0.02)]"
                >
                  <div>
                    {/* Item Frame */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-luxury-midnight border border-luxury-gold/5">
                      <Image
                        src={p.images?.[0] || "/luxury_hero.png"}
                        alt={p.name}
                        fill
                        priority={idx === 0}

                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-[1500ms] group-hover:scale-105"
                      />
                      
                      {/* Theme Tag Overlay */}
                      {p.theme_tags && p.theme_tags.length > 0 && (
                        <div className="absolute bottom-4 left-4 flex flex-wrap gap-1.5">
                          {p.theme_tags.map((tag) => (
                            <span
                              key={tag}
                              className="bg-luxury-midnight/90 backdrop-blur-sm text-[8px] tracking-[0.2em] font-semibold text-luxury-gold px-2 py-0.5 border border-luxury-gold/10 uppercase"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Metadata Details */}
                    <div className="mt-6 flex justify-between items-start gap-4">
                      <div>
                        <h2 className="text-base font-serif font-light tracking-[0.1em] text-luxury-cream group-hover:text-luxury-gold transition-colors duration-300">
                          {p.name}
                        </h2>
                        <p className="text-[11px] text-luxury-linen/50 tracking-wider font-light mt-1 uppercase">
                          {p.stock > 0 ? `Boutique Stock: ${p.stock}` : "Atelier Sold Out"}
                        </p>
                      </div>
                      <span className="text-sm font-sans text-luxury-gold font-medium tracking-wider">
                        €{p.price.toLocaleString()}
                      </span>
                    </div>

                    <p className="text-xs text-luxury-linen/70 tracking-wide font-light leading-relaxed mt-4 line-clamp-2">
                      {p.description}
                    </p>
                  </div>

                  <Link
                    href={`/products/${p.slug}`}
                    className="mt-6 text-[10px] tracking-[0.25em] font-bold text-luxury-gold uppercase flex items-center gap-2 hover:translate-x-1 transition-transform duration-300"
                  >
                    EXAMINE CREATION <ArrowRightIcon size={12} />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
