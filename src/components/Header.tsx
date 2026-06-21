"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  SearchIcon,
  UserIcon,
  HeartIcon,
  ShoppingBagIcon,
  MenuIcon,
  CloseIcon,
  ChevronDownIcon,
  GlobeIcon,
} from "./icons";
import { useCart } from "@/context/CartContext";

export const Header: React.FC = () => {
  const { state: cartState } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Add scroll listener to make the header background adapt elegantly when scrolling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "NEW ARRIVALS", href: "#new-arrivals" },
    { label: "THE MAISON", href: "#maison" },
    { label: "COLLECTIONS", href: "#collections" },
    { label: "COUTURE", href: "#couture" },
    { label: "JOURNAL", href: "/blog" },
    { label: "ABOUT", href: "#about" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-luxury-midnight/90 backdrop-blur-md py-4 border-b border-luxury-gold/10 shadow-[0_10px_30px_rgba(5,17,14,0.3)]"
          : "bg-transparent py-6 border-b border-transparent"
      }`}
    >
      {/* Top Boutique Announcement Ticker */}
      <div className="absolute top-0 left-0 right-0 bg-luxury-gold text-luxury-midnight text-[9px] font-bold tracking-[0.25em] py-1 text-center select-none uppercase">
        Complimentary Atelier Delivery & Returns on all boutique orders
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-2">
        <div className="flex items-center justify-between">
          
          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden text-luxury-cream hover:text-luxury-gold p-1 -ml-1 transition-colors duration-300"
            aria-label="Open Menu"
          >
            <MenuIcon size={24} />
          </button>

          {/* Left: Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="relative text-xs tracking-[0.2em] font-sans font-medium text-luxury-linen hover:text-luxury-gold py-2 transition-colors duration-300 group"
              >
                {link.label}
                {/* Micro-interaction: Expanding Gold Bar Underline */}
                <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-luxury-gold transition-all duration-300 group-hover:w-full group-hover:left-0" />
              </Link>
            ))}
          </nav>

          {/* Center: Brand Identity Logo */}
          <Link
            href="/"
            className="flex flex-col items-center text-center select-none group"
          >
            <span className="text-xl md:text-2xl font-serif tracking-[0.3em] font-light text-luxury-cream group-hover:text-luxury-gold transition-colors duration-500">
              ANTIGRAVITY
            </span>
            <span className="text-[8px] tracking-[0.6em] text-luxury-gold font-sans font-semibold mt-1">
              PARIS
            </span>
          </Link>

          {/* Right: Actions */}
          <div className="flex items-center space-x-3 md:space-x-6 text-luxury-cream">
            <button
              className="hover:text-luxury-gold p-1.5 transition-colors duration-300 hidden md:block"
              aria-label="Change Language"
            >
              <GlobeIcon size={18} />
            </button>
            <button
              className="hover:text-luxury-gold p-1.5 transition-colors duration-300"
              aria-label="Search"
            >
              <SearchIcon size={20} />
            </button>
            <button
              className="hover:text-luxury-gold p-1.5 transition-colors duration-300 hidden sm:block"
              aria-label="Account"
            >
              <UserIcon size={20} />
            </button>
            <button
              className="hover:text-luxury-gold p-1.5 transition-colors duration-300 hidden sm:block"
              aria-label="Wishlist"
            >
              <HeartIcon size={20} />
            </button>
            <Link
              href="/checkout"
              className="hover:text-luxury-gold p-1.5 transition-colors duration-300 relative flex items-center"
              aria-label="Shopping Bag"
            >
              <ShoppingBagIcon size={20} />
              <span className="absolute -top-1 -right-1 bg-luxury-gold text-luxury-midnight text-[8px] font-bold w-4 h-4 flex items-center justify-center rounded-full border border-luxury-midnight shadow-sm">
                {cartState.items.reduce((total, item) => total + item.quantity, 0)}
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-luxury-midnight/98 transition-all duration-500 lg:hidden ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col h-full px-6 py-8">
          <div className="flex items-center justify-between border-b border-luxury-gold/10 pb-6">
            <span className="text-lg font-serif tracking-[0.25em] text-luxury-gold">
              ANTIGRAVITY
            </span>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-luxury-cream hover:text-luxury-gold p-1.5 transition-colors duration-300"
              aria-label="Close Menu"
            >
              <CloseIcon size={24} />
            </button>
          </div>

          <nav className="flex flex-col space-y-6 mt-12 text-center">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg tracking-[0.2em] font-serif text-luxury-cream hover:text-luxury-gold py-2 transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto border-t border-luxury-gold/10 pt-8 flex flex-col space-y-4 text-center">
            <div className="flex items-center justify-center space-x-6">
              <button className="flex items-center space-x-2 text-xs tracking-widest text-luxury-linen hover:text-luxury-gold">
                <GlobeIcon size={16} />
                <span>EUROPE (EN)</span>
              </button>
              <Link
                href="#profile"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xs tracking-widest text-luxury-linen hover:text-luxury-gold"
              >
                MY ACCOUNT
              </Link>
            </div>
            <p className="text-[10px] tracking-widest text-luxury-gold/40">
              © ANTIGRAVITY MAISON 2026
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};
