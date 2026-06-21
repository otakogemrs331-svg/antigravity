import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Journal | Antigravity Atelier",
  description: "Trail reviews, nature narratives, and cosmic craftsmanship chronicles from the Antigravity Atelier.",
};

const FALLBACK_POSTS = [
  {
    id: "post-1",
    title: "The Art of Trail Reading in Haute Couture",
    slug: "art-of-trail-reading",
    excerpt: "Exploring the synthesis between extreme wilderness exploration and delicate structural tailoring.",
    cover_image: "/luxury_hero.png",
    published_at: new Date().toISOString(),
  },
  {
    id: "post-2",
    title: "Cosmic Craftsmanship: Engineering the Deep Woods Linen Smock",
    slug: "engineering-deep-woods-smock",
    excerpt: "A deep dive into the 300-hour process behind dyeing organic linen with wild moss extracts.",
    cover_image: "/luxury_couture.png",
    published_at: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
];

interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  cover_image: string | null;
  published_at: string;
}

export default async function BlogIndexPage() {
  const { data: posts, error } = await supabase
    .from("posts")
    .select("id, title, slug, excerpt, cover_image, published_at")
    .order("published_at", { ascending: false });

  const displayPosts: Post[] = !error && posts && posts.length > 0 ? posts : FALLBACK_POSTS;

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
      <div className="text-center mb-20 space-y-4">
        <span className="text-xs tracking-[0.3em] font-sans font-bold text-luxury-gold uppercase">
          THE JOURNAL
        </span>
        <h1 className="text-4xl md:text-6xl font-serif text-luxury-cream tracking-[0.1em] font-light">
          NATURE NARRATIVES
        </h1>
        <p className="text-sm text-luxury-linen tracking-widest max-w-2xl mx-auto leading-relaxed">
          Chronicles of cosmic craftsmanship and trail reviews directly from the Parisian Atelier.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {displayPosts.map((post, idx) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group block space-y-6"
          >
            <div className="relative aspect-[4/3] overflow-hidden border border-luxury-gold/10 bg-luxury-midnight">
              <Image
                src={post.cover_image || "/luxury_hero.png"}
                alt={post.title}
                fill
                priority={idx === 0}
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            
            <div className="space-y-3">
              <p className="text-[10px] text-luxury-gold tracking-[0.2em] font-semibold uppercase">
                {new Date(post.published_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <h2 className="text-xl font-serif text-luxury-cream group-hover:text-luxury-gold transition-colors duration-300">
                {post.title}
              </h2>
              <p className="text-sm text-luxury-linen leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
              
              <div className="pt-2 text-xs tracking-widest text-luxury-gold uppercase font-semibold flex items-center gap-2 group-hover:gap-4 transition-all duration-300">
                READ ARTICLE
                <ArrowRightIcon size={14} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
