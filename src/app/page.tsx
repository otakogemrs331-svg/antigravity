import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

export default function Home() {
  const collections = [
    {
      title: "ATELIER COUTURE",
      description: "Handcrafted silks and custom metallic embroidery made to drape seamlessly, redefining the modern silhouette.",
      image: "/luxury_couture.png",
      href: "#couture",
      badge: "COUTURE",
    },
    {
      title: "HAUTE HORLOGERIE",
      description: "Exquisite mechanical marvels featuring gold gears and hand-calibrated stellar cycles. Conceived for the timeless.",
      image: "/luxury_horology.png",
      href: "#horlogerie",
      badge: "FINE HOROLOGY",
    },
  ];

  return (
    <div className="bg-luxury-midnight text-luxury-cream min-h-screen">
      {/* 1. Hero Section (Editorial Showcase) */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-6 md:px-12 pt-16">
        {/* Background Image with elegant overlay gradient */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/luxury_hero.png"
            alt="Antigravity Couture Editorial Showcase"
            fill
            priority
            className="object-cover object-center brightness-50 contrast-125 scale-105 transition-transform duration-[4000ms] hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-midnight via-luxury-midnight/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-midnight/70 via-transparent to-luxury-midnight/70" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl text-center flex flex-col items-center mt-12">
          <span className="text-[10px] md:text-xs font-semibold tracking-[0.4em] text-luxury-gold uppercase mb-4 animate-fade-in">
            L'ATELIER ANTIGRAVITY
          </span>
          <h1 className="text-4xl md:text-7xl font-serif font-light tracking-[0.2em] text-luxury-cream leading-tight mb-6">
            WEIGHTLESS<br />
            <span className="italic text-luxury-gold-light">ELEGANCE</span>
          </h1>
          <p className="max-w-xl text-xs md:text-sm font-sans font-light tracking-widest text-luxury-linen leading-relaxed mb-10 select-none">
            A convergence of premium weightless fabrics, exquisite tailored fits, and high-complication cosmic mechanics. Conceived in Paris. Made to transcend.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="#collections"
              className="px-8 py-3.5 border border-luxury-gold text-luxury-gold text-[10px] font-bold tracking-[0.3em] uppercase bg-transparent hover:bg-luxury-gold hover:text-luxury-midnight transition-all duration-300 relative group overflow-hidden"
            >
              EXPLORE COLLECTIONS
            </Link>
            <Link
              href="#appointment"
              className="px-8 py-3.5 border border-luxury-gold/25 text-luxury-cream text-[10px] font-bold tracking-[0.3em] uppercase bg-luxury-midnight/40 backdrop-blur-sm hover:border-luxury-gold transition-all duration-300"
            >
              BOOK CONSULTATION
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-luxury-linen/50 select-none">
          <span className="text-[9px] tracking-[0.3em] uppercase font-light">SCROLL</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-luxury-gold/50 to-transparent relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-luxury-gold animate-bounce" />
          </div>
        </div>
      </section>

      {/* 2. Maison Statement / Brand Manifesto */}
      <section className="py-24 px-6 md:px-12 max-w-5xl mx-auto text-center border-b border-luxury-gold/5">
        <div className="flex justify-center mb-8">
          <div className="w-12 h-[1px] bg-luxury-gold/30" />
        </div>
        <h2 className="text-xs tracking-[0.3em] font-sans font-bold text-luxury-gold uppercase mb-6">
          THE PHILOSOPHY
        </h2>
        <p className="text-xl md:text-3xl font-serif font-light text-luxury-cream/90 leading-relaxed tracking-wide italic max-w-4xl mx-auto">
          "Luxury is not defined by weight, but by the seamless feeling of absolute lightness. We weave premium textiles with cosmological inspiration to establish a new frontier in high couture."
        </p>
        <p className="text-xs tracking-[0.2em] font-sans text-luxury-gold/60 mt-6 uppercase">
          — ANTIGRAVITY MAISON CREATIVE DIRECTORY
        </p>
      </section>

      {/* 3. Split Collections Grid */}
      <section id="collections" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-[10px] tracking-[0.3em] text-luxury-gold font-bold uppercase block mb-2">
              CURATED ESSENTIALS
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-light tracking-[0.15em] text-luxury-cream">
              THE SEASONAL EXHIBITION
            </h2>
          </div>
          <Link
            href="#all-exhibitions"
            className="text-xs tracking-[0.2em] text-luxury-gold hover:text-luxury-gold-light transition-colors duration-300 flex items-center gap-2 border-b border-luxury-gold/20 pb-1"
          >
            VIEW ALL CAMPAIGNS <ArrowRightIcon size={14} />
          </Link>
        </div>

        {/* Two-column layout with high-end styling */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {collections.map((col, idx) => (
            <div
              key={col.title}
              className="flex flex-col group cursor-pointer"
            >
              {/* Image Frame with hover overflow-zoom */}
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-luxury-gold/10 bg-luxury-midnight">
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105 brightness-95 group-hover:brightness-100"
                />
                
                {/* Floating Category Badge */}
                <span className="absolute top-6 left-6 bg-luxury-midnight/90 backdrop-blur-md border border-luxury-gold/20 px-3 py-1.5 text-[8px] font-bold tracking-[0.25em] text-luxury-gold uppercase rounded-none">
                  {col.badge}
                </span>

                {/* Subtly glowing gold border overlays on hover */}
                <div className="absolute inset-0 border border-luxury-gold/0 group-hover:border-luxury-gold/30 transition-all duration-700 pointer-events-none" />
              </div>

              {/* Title & Description */}
              <div className="mt-8 flex flex-col items-start">
                <h3 className="text-lg md:text-xl font-serif font-light tracking-[0.15em] text-luxury-cream group-hover:text-luxury-gold transition-colors duration-300">
                  {col.title}
                </h3>
                <p className="text-xs text-luxury-linen/80 tracking-wide leading-relaxed mt-3 mb-6 max-w-xl font-light">
                  {col.description}
                </p>
                <Link
                  href={col.href}
                  className="text-[10px] tracking-[0.25em] text-luxury-gold uppercase font-bold flex items-center gap-2 group-hover:translate-x-1 transition-transform duration-300"
                >
                  ACQUIRE PIECE <ArrowRightIcon size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
