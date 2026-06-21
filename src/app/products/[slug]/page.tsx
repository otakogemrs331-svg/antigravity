import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { ArrowRightIcon } from "@/components/icons";
import { AddToCartButton } from "@/components/AddToCartButton";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

// Keep fallbacks in sync with ProductCatalog for database configuration safety
const FALLBACK_PRODUCTS = [
  {
    id: "fallback-1",
    name: "L'Atelier Trail-Reading Trench",
    slug: "trail-reading-trench",
    description: "An ultra-lightweight, weather-resistant silk-blend trench coat featuring a structural internal spine and a hidden book holster. Tailored for literary journeys in high altitude.",
    price: 2450,
    stock: 5,
    category_name: "Couture Atelier",
    theme_tags: ["Trail Reading", "Couture", "Silk"],
    images: ["/luxury_couture.png"],
  },
  {
    id: "fallback-2",
    name: "Cosmic Survival Chronometer",
    slug: "cosmic-survival-chronometer",
    description: "A high-complication automatic watch equipped with a mechanical solar compass, carbon-fiber outer cage, and a 72-hour power reserve. Engineered for survival in extreme wilderness.",
    price: 18900,
    stock: 3,
    category_name: "Fine Horology",
    theme_tags: ["Survival", "Horology", "Gold"],
    images: ["/luxury_horology.png"],
  },
  {
    id: "fallback-3",
    name: "Deep Woods Linen Smock",
    slug: "deep-woods-linen-smock",
    description: "Artisan organic linen smock dyed with forest moss extracts. Offers a signature boxy structural fit, reinforcing the core Antigravity weightless silhouette.",
    price: 1650,
    stock: 12,
    category_name: "Couture Atelier",
    theme_tags: ["Deep Woods", "Couture", "Linen"],
    images: ["/luxury_hero.png"],
  },
  {
    id: "fallback-4",
    name: "Alpine Reading Cloak",
    slug: "alpine-reading-cloak",
    description: "Heavyweight double-faced cashmere reading cloak with deep side pockets built for hardcover editions and draft coordinates.",
    price: 3800,
    stock: 4,
    category_name: "Couture Atelier",
    theme_tags: ["Trail Reading", "Couture", "Cashmere"],
    images: ["/luxury_couture.png"],
  },
  {
    id: "fallback-5",
    name: "Aero-Explorer Survival Compass",
    slug: "aero-explorer-compass",
    description: "A precision magnetic navigation pendant hand-finished in 18k metallic gold. A luxurious talisman for deep woods orientations.",
    price: 4200,
    stock: 7,
    category_name: "Fine Horology",
    theme_tags: ["Survival", "Horology", "Gold"],
    images: ["/luxury_horology.png"],
  }
];

// Next.js 15+ Async Dynamic Metadata Resolver
export async function generateMetadata(props: ProductPageProps): Promise<Metadata> {
  const { slug } = await props.params;

  // Retrieve active record live from Supabase
  const { data: product } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!product) {
    const fallback = FALLBACK_PRODUCTS.find((p) => p.slug === slug);
    if (fallback) {
      return {
        title: `${fallback.name} | Antigravity Atelier`,
        description: fallback.description,
        openGraph: {
          title: `${fallback.name} | Antigravity Atelier`,
          description: fallback.description,
          images: [{ url: fallback.images[0] }],
        },
      };
    }
    return {
      title: "Examine Creation | Antigravity Atelier",
      description: "Discover handcrafted luxury creations.",
    };
  }

  return {
    title: `${product.name} | Antigravity Atelier`,
    description: product.description || "Discover handcrafted luxury creations at Antigravity.",
    openGraph: {
      title: `${product.name} | Antigravity Atelier`,
      description: product.description || "Discover handcrafted luxury creations at Antigravity.",
      images: product.images && product.images.length > 0 ? [{ url: product.images[0] }] : [],
    },
  };
}

export default async function ProductDetailPage(props: ProductPageProps) {
  const { slug } = await props.params;

  // Fetch active record live from Supabase
  const { data: product } = await supabase
    .from("products")
    .select("*, categories(name)")
    .eq("slug", slug)
    .single();

  interface DisplayProduct {
    id: string;
    slug: string;
    name: string;
    description: string | null;
    price: number;
    stock: number;
    category_name: string;
    theme_tags: string[];
    images: string[];
  }

  // Map to matching layout data structures
  let displayProduct: DisplayProduct | null = null;

  if (product) {
    displayProduct = {
      id: product.id,
      slug: product.slug,
      name: product.name,
      description: product.description,
      price: Number(product.price),
      stock: product.stock,
      category_name: (product.categories as any)?.name || "Maison Collection",
      theme_tags: product.theme_tags || [],
      images: product.images && product.images.length > 0 ? product.images : ["/luxury_hero.png"],
    };
  } else {
    // Graceful fallback to our curated in-memory products
    const fallback = FALLBACK_PRODUCTS.find((p) => p.slug === slug);
    if (fallback) {
      displayProduct = {
        id: fallback.id,
        slug: fallback.slug,
        name: fallback.name,
        description: fallback.description,
        price: fallback.price,
        stock: fallback.stock,
        category_name: fallback.category_name,
        theme_tags: fallback.theme_tags,
        images: fallback.images,
      };
    }
  }

  // If both live query and mock fallback match nothing, trigger 404
  if (!displayProduct) {
    notFound();
  }

  const isOutOfStock = displayProduct.stock <= 0;
  const isCouture = displayProduct.category_name?.toLowerCase().includes("couture");

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
      
      {/* Back Button Link */}
      <div className="mb-12">
        <Link
          href="/products"
          className="text-xs tracking-[0.25em] text-luxury-linen hover:text-luxury-gold uppercase transition-colors inline-flex items-center gap-2 group"
        >
          <span className="rotate-180 block group-hover:-translate-x-1 transition-transform">
            <ArrowRightIcon size={12} />
          </span>
          BACK TO CATALOGUE
        </Link>
      </div>

      {/* Editorial Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        
        {/* Left Column: Product Showcase Imagery */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-luxury-gold/10 bg-luxury-midnight shadow-lg">
            <Image
              src={displayProduct.images[0]}
              alt={`${displayProduct.name} main view`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover transition-transform duration-[2000ms] hover:scale-105"
            />
          </div>
          {displayProduct.images.length > 1 && (
            <div className="grid grid-cols-3 gap-4">
              {displayProduct.images.slice(1).map((img: string, idx: number) => (
                <div
                  key={idx}
                  className="relative aspect-square border border-luxury-gold/5 bg-luxury-midnight overflow-hidden cursor-pointer"
                >
                  <Image
                    src={img}
                    alt={`${displayProduct.name} detail view ${idx + 1}`}
                    fill
                    sizes="20vw"
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Specifications & Checkout Actions */}
        <div className="lg:col-span-5 flex flex-col justify-start space-y-8">
          
          {/* Header Specifications */}
          <div>
            <span className="text-[10px] tracking-[0.4em] text-luxury-gold font-bold uppercase block mb-3">
              {displayProduct.category_name}
            </span>
            <h1 className="text-3xl md:text-4xl font-serif font-light tracking-[0.15em] text-luxury-cream leading-tight">
              {displayProduct.name}
            </h1>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {displayProduct.theme_tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-luxury-gold/5 text-[9px] tracking-[0.2em] font-semibold text-luxury-gold px-2.5 py-1 border border-luxury-gold/15 uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Pricing & Stock Indicators */}
          <div className="pb-6 border-b border-luxury-gold/10 flex justify-between items-baseline">
            <span className="text-2xl font-sans text-luxury-gold font-medium tracking-wide">
              €{displayProduct.price.toLocaleString()}
            </span>
            <span className="text-xs tracking-widest text-luxury-linen/50 uppercase font-light">
              {isOutOfStock ? "Out of Stock at Atelier" : `Atelier Units Available: ${displayProduct.stock}`}
            </span>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h3 className="text-xs tracking-[0.2em] font-sans font-bold text-luxury-cream uppercase">
              CREATIVE DESCRIPTION
            </h3>
            <p className="text-sm text-luxury-linen font-light leading-relaxed tracking-wide">
              {displayProduct.description}
            </p>
          </div>

          {/* Sizing/Specification Selectors */}
          <div className="space-y-4">
            <h3 className="text-xs tracking-[0.2em] font-sans font-bold text-luxury-cream uppercase">
              SELECT OPTION
            </h3>
            {isCouture ? (
              <div className="grid grid-cols-4 gap-3">
                {["S", "M", "L", "XL"].map((sz) => (
                  <button
                    key={sz}
                    disabled={isOutOfStock}
                    className="py-3 border border-luxury-gold/20 hover:border-luxury-gold text-xs tracking-widest uppercase transition-colors duration-300 disabled:opacity-30 disabled:hover:border-luxury-gold/20"
                  >
                    {sz}
                  </button>
                ))}
              </div>
            ) : (
              <button
                disabled={isOutOfStock}
                className="w-full py-3 border border-luxury-gold text-xs tracking-[0.25em] uppercase text-luxury-gold bg-transparent font-medium"
              >
                UNIQUE CALIBER EDITION
              </button>
            )}
          </div>

          {/* Main Transaction Button */}
          <div className="pt-4 space-y-4">
            <AddToCartButton
              product={{
                id: displayProduct.id,
                name: displayProduct.name,
                price: displayProduct.price,
                slug: displayProduct.slug,
                image_url: displayProduct.images[0],
              }}
              isOutOfStock={isOutOfStock}
            />
            
            <p className="text-[10px] text-center text-luxury-linen/50 tracking-wider font-light uppercase">
              COMPLIMENTARY INSURED WHITE-GLOVE SHIPPING & TAXES INCLUDED
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
