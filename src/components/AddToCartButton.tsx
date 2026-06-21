"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

interface AddToCartButtonProps {
  product: {
    id: string;
    name: string;
    price: number;
    slug: string;
    image_url: string;
  };
  isOutOfStock: boolean;
}

export function AddToCartButton({ product, isOutOfStock }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const router = useRouter();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      slug: product.slug,
      image_url: product.image_url,
    });
    
    // Simulate micro-interaction delay
    setTimeout(() => {
      setIsAdding(false);
      router.push("/checkout");
    }, 600);
  };

  return (
    <button
      disabled={isOutOfStock || isAdding}
      onClick={handleAddToCart}
      className="w-full py-4 bg-luxury-gold text-luxury-midnight hover:bg-luxury-gold/90 text-xs font-bold tracking-[0.3em] uppercase transition-all duration-300 shadow-md disabled:opacity-30 disabled:hover:bg-luxury-gold"
    >
      {isOutOfStock ? "SOLD OUT" : isAdding ? "ACQUIRING..." : "REQUEST ACQUISITION"}
    </button>
  );
}
