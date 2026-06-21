import React, { Suspense } from "react";
import type { Metadata } from "next";
import { supabase } from "@/lib/supabase";
import { ProductCatalog } from "@/components/ProductCatalog";

// Next.js 15+ Async Metadata Handling
export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Atelier Catalogue | Antigravity Storefront",
    description: "Browse the exclusive seasonal haute couture, bespoke ready-to-wear, and cosmic fine horology collections at the Antigravity online boutique.",
    keywords: ["Atelier Catalogue", "Antigravity Collections", "Shop Luxury Watch", "High-Fashion Apparel", "Bespoke Silks"],
    openGraph: {
      title: "Atelier Catalogue | Antigravity Storefront",
      description: "Examine seasonal couture, tailored smocks, and fine mechanical wristwatches.",
      type: "website",
    },
  };
}

export default async function ProductsPage() {
  // Query both products and categories from Supabase in a single parallel influx
  const [productsRes, categoriesRes] = await Promise.all([
    supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("categories")
      .select("*")
      .order("name", { ascending: true }),
  ]);

  // Extract query arrays or fall back to empty collections for proxy protection
  const initialProducts = productsRes.data || [];
  const initialCategories = categoriesRes.data || [];

  return (
    <div className="w-full min-h-screen bg-luxury-midnight pt-12">
      {/* Suspense boundary around useSearchParams() call in ProductCatalog */}
      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-24">
            <div className="animate-pulse space-y-12">
              <div className="space-y-4">
                <div className="h-4 w-32 bg-luxury-gold/10 rounded" />
                <div className="h-10 w-64 bg-luxury-gold/5 rounded" />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-16">
                <div className="space-y-6">
                  <div className="h-8 w-full bg-luxury-gold/10 rounded" />
                  <div className="h-32 w-full bg-luxury-gold/5 rounded" />
                </div>
                <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
                  {[1, 2].map((i) => (
                    <div
                      key={i}
                      className="aspect-[4/5] bg-luxury-gold/[0.02] border border-luxury-gold/5 rounded"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        }
      >
        <ProductCatalog
          initialProducts={initialProducts}
          initialCategories={initialCategories}
        />
      </Suspense>
    </div>
  );
}
