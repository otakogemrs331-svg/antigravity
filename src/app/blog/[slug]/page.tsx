import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { ArrowRightIcon } from "@/components/icons";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

const FALLBACK_POSTS = [
  {
    id: "post-1",
    title: "The Art of Trail Reading in Haute Couture",
    slug: "art-of-trail-reading",
    excerpt: "Exploring the synthesis between extreme wilderness exploration and delicate structural tailoring.",
    content: "The concept of trail reading—navigating deep wilderness via subtle environmental cues—has historically belonged to survivalists. However, the Antigravity Atelier has spent the last decade translating this philosophy into haute couture.\\n\\nOur latest collection challenges the boundary between functional survival gear and elite Parisian fashion. We believe that a garment should not only protect its wearer against extreme altitudes but also serve as a structural canvas for human ambition.\\n\\nEvery stitch in the Trail-Reading Trench is engineered to carry the weight of both a compass and a philosophical text, allowing the modern avant-garde to traverse both physical and intellectual landscapes.",
    cover_image: "/luxury_hero.png",
    published_at: new Date().toISOString(),
  },
  {
    id: "post-2",
    title: "Cosmic Craftsmanship: Engineering the Deep Woods Linen Smock",
    slug: "engineering-deep-woods-smock",
    excerpt: "A deep dive into the 300-hour process behind dyeing organic linen with wild moss extracts.",
    content: "True luxury is born from patience. The Deep Woods Linen Smock represents our dedication to cosmic craftsmanship, requiring over 300 hours of manual labor before a single seam is sewn.\\n\\nThe journey begins in the dense forests outside Paris, where our artisans responsibly forage wild moss. These extracts are then meticulously distilled over three weeks to create a vibrant, living dye that responds dynamically to sunlight and ambient humidity.\\n\\nWhen woven into our signature boxy structural fit, the resulting garment does not just drape over the body; it interacts with it. It is an artifact of the forest, engineered for the elite urban explorer.",
    cover_image: "/luxury_couture.png",
    published_at: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
];

export async function generateMetadata(props: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await props.params;

  const { data: post } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!post) {
    const fallback = FALLBACK_POSTS.find((p) => p.slug === slug);
    if (fallback) {
      return {
        title: `${fallback.title} | Antigravity Journal`,
        description: fallback.excerpt,
        openGraph: {
          title: fallback.title,
          description: fallback.excerpt,
          images: [{ url: fallback.cover_image }],
        },
      };
    }
    return {
      title: "Journal | Antigravity Atelier",
    };
  }

  return {
    title: `${post.title} | Antigravity Journal`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.cover_image ? [{ url: post.cover_image }] : [],
    },
  };
}

export default async function BlogPostPage(props: BlogPostPageProps) {
  const { slug } = await props.params;

  const { data: post } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .single();

  let displayPost = post;

  if (!displayPost) {
    const fallback = FALLBACK_POSTS.find((p) => p.slug === slug);
    if (fallback) {
      displayPost = fallback;
    } else {
      notFound();
    }
  }

  return (
    <article className="max-w-4xl mx-auto px-6 md:px-12 py-16">
      
      {/* Back Link */}
      <div className="mb-12">
        <Link
          href="/blog"
          className="text-xs tracking-[0.25em] text-luxury-linen hover:text-luxury-gold uppercase transition-colors inline-flex items-center gap-2 group"
        >
          <span className="rotate-180 block group-hover:-translate-x-1 transition-transform">
            <ArrowRightIcon size={12} />
          </span>
          BACK TO JOURNAL
        </Link>
      </div>

      {/* Header */}
      <header className="mb-16 text-center space-y-6">
        <time className="text-[10px] tracking-[0.3em] font-sans font-bold text-luxury-gold uppercase block">
          {new Date(displayPost.published_at).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
        <h1 className="text-4xl md:text-5xl font-serif text-luxury-cream tracking-[0.05em] leading-tight">
          {displayPost.title}
        </h1>
        <p className="text-lg text-luxury-linen/80 tracking-wide font-light italic max-w-2xl mx-auto">
          {displayPost.excerpt}
        </p>
      </header>

      {/* Hero Image */}
      {displayPost.cover_image && (
        <div className="relative w-full aspect-[21/9] mb-16 border border-luxury-gold/10 shadow-xl overflow-hidden">
          <Image
            src={displayPost.cover_image}
            alt={displayPost.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 900px"
          />
        </div>
      )}

      {/* Content */}
      <div className="prose prose-invert prose-luxury max-w-none space-y-8 text-luxury-cream">
        {displayPost.content.split("\\n\\n").map((paragraph: string, idx: number) => (
          <p key={idx} className="text-base md:text-lg leading-relaxed tracking-wide font-light">
            {paragraph}
          </p>
        ))}
      </div>

      {/* Footer Signature */}
      <footer className="mt-24 pt-12 border-t border-luxury-gold/20 text-center">
        <span className="text-[10px] tracking-[0.5em] text-luxury-gold font-bold uppercase">
          ANTIGRAVITY ATELIER PARIS
        </span>
      </footer>
    </article>
  );
}
