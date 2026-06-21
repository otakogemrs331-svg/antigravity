"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "./icons";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubmitted(true);
      setEmail("");
    }
  };

  const footerGroups = [
    {
      title: "THE COLLECTIONS",
      links: [
        { label: "Haute Couture", href: "#couture" },
        { label: "Ready-To-Wear", href: "#rtw" },
        { label: "Fine Jewelry", href: "#jewelry" },
        { label: "Haute Horlogerie", href: "#horlogerie" },
        { label: "Fragrance & Beauty", href: "#beauty" },
      ],
    },
    {
      title: "CLIENT SERVICE",
      links: [
        { label: "Bespoke Consultations", href: "#consultations" },
        { label: "Care & Maintenance", href: "#care" },
        { label: "Boutique Locator", href: "#boutiques" },
        { label: "Shipping & Returns", href: "#shipping" },
        { label: "Client FAQ", href: "#faq" },
      ],
    },
    {
      title: "THE ATELIER",
      links: [
        { label: "Maison Heritage", href: "#heritage" },
        { label: "Craftsmanship & Artistry", href: "#craftsmanship" },
        { label: "Sustainability Commitments", href: "#sustainability" },
        { label: "Press & News", href: "#press" },
        { label: "Careers", href: "#careers" },
      ],
    },
  ];

  return (
    <footer className="bg-luxury-midnight border-t border-luxury-gold/10 pt-16 pb-8 px-6 md:px-12 text-luxury-linen">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-12 border-b border-luxury-gold/5">
          
          {/* Newsletter Section */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            <h3 className="text-sm font-serif tracking-[0.2em] text-luxury-gold uppercase mb-3">
              SUBSCRIBE TO THE MAISON
            </h3>
            <p className="text-xs text-luxury-linen/70 leading-relaxed tracking-wide mb-6 max-w-sm">
              Register to receive early access to seasonal collections, private event invitations, and bespoke atelier news.
            </p>

            {isSubmitted ? (
              <div className="p-4 border border-luxury-gold/20 bg-luxury-gold/5 rounded-sm max-w-md transition-all duration-500">
                <p className="text-xs text-luxury-gold tracking-widest uppercase font-semibold">
                  Maison Registration Complete
                </p>
                <p className="text-[11px] text-luxury-linen/80 mt-1 leading-relaxed">
                  A personal invitation code has been dispatched. Welcome to Antigravity.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col space-y-2 max-w-md">
                <div className="relative flex items-center border-b border-luxury-gold/20 focus-within:border-luxury-gold transition-colors duration-300 py-2">
                  <input
                    type="email"
                    required
                    placeholder="ENTER YOUR EMAIL ADDRESS"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-transparent border-none text-xs text-luxury-cream placeholder-luxury-linen/30 w-full focus:outline-none tracking-widest uppercase font-sans py-1"
                  />
                  <button
                    type="submit"
                    className="text-luxury-linen hover:text-luxury-gold p-1 transition-colors duration-300 flex items-center justify-center"
                    aria-label="Subscribe"
                  >
                    <ArrowRightIcon size={16} />
                  </button>
                </div>
                <label className="text-[10px] text-luxury-linen/40 leading-relaxed font-light tracking-wide">
                  By subscribing, you consent to our Privacy & Cookie Policy.
                </label>
              </form>
            )}
          </div>

          {/* Links Section */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            {footerGroups.map((group) => (
              <div key={group.title} className="flex flex-col space-y-4">
                <h4 className="text-xs tracking-[0.2em] font-sans font-semibold text-luxury-cream select-none">
                  {group.title}
                </h4>
                <ul className="flex flex-col space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-xs tracking-wider text-luxury-linen/80 hover:text-luxury-gold transition-colors duration-300 font-light"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:items-start text-center md:text-left">
            <span className="text-xs tracking-[0.2em] font-light text-luxury-cream">
              © 2026 ANTIGRAVITY COUTURE
            </span>
            <span className="text-[10px] tracking-[0.15em] text-luxury-linen/40 mt-1 uppercase font-light">
              Conceived in Paris. Built for the cosmos.
            </span>
          </div>

          {/* Maison Center Logo Watermark */}
          <div className="text-center py-4 select-none opacity-20">
            <span className="text-2xl md:text-3xl font-serif tracking-[0.4em] font-light text-luxury-cream">
              ANTIGRAVITY
            </span>
          </div>

          {/* Legal/T&C Navigation */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[10px] tracking-[0.15em]">
            <Link href="#privacy" className="hover:text-luxury-gold transition-colors duration-300">
              PRIVACY POLICY
            </Link>
            <Link href="#terms" className="hover:text-luxury-gold transition-colors duration-300">
              TERMS OF USE
            </Link>
            <Link href="#accessibility" className="hover:text-luxury-gold transition-colors duration-300">
              ACCESSIBILITY
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
