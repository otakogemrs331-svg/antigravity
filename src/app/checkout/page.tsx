"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

type CheckoutStep = "shipping" | "payment" | "review" | "success";

export default function CheckoutPage() {
  const { state, calculateShippingAndTax, clearCart } = useCart();
  const router = useRouter();
  
  const [currentStep, setCurrentStep] = useState<CheckoutStep>("shipping");
  const [shippingDetails, setShippingDetails] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    country: "",
    postalCode: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  // If cart is empty and not on success step, show empty state
  if (state.items.length === 0 && currentStep !== "success") {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h1 className="text-3xl font-serif text-luxury-gold tracking-[0.2em] mb-6">YOUR ATELIER BAG IS EMPTY</h1>
        <p className="text-luxury-linen text-sm tracking-wider mb-8">Discover our new collections and couture pieces.</p>
        <Link href="/products" className="bg-luxury-gold text-luxury-midnight px-8 py-3 text-xs tracking-[0.25em] font-bold hover:bg-luxury-cream transition-colors duration-300">
          EXPLORE BOUTIQUE
        </Link>
      </div>
    );
  }

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Calculate dynamic shipping and taxes based on location
    calculateShippingAndTax(shippingDetails.country, shippingDetails.city);
    setCurrentStep("payment");
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Move to review
    setCurrentStep("review");
  };

  const handlePlaceOrder = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cart: state,
          shippingDetails,
        }),
      });

      if (response.ok) {
        clearCart();
        setCurrentStep("success");
      } else {
        // Handle checkout failure silently in UI for now
      }
    } catch (error) {
      // Silently handle fetch errors
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
      <h1 className="text-4xl font-serif text-luxury-gold tracking-[0.2em] text-center mb-12">SECURE CHECKOUT</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Form Steps */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Step 1: Shipping */}
          {currentStep !== "success" && (
            <div className={`p-6 border ${currentStep === "shipping" ? "border-luxury-gold shadow-sm" : "border-luxury-gold/20 opacity-60"}`}>
              <h2 className="text-xl font-serif text-luxury-cream tracking-widest mb-6">1. SHIPPING COUTURE</h2>
              {currentStep === "shipping" ? (
                <form onSubmit={handleShippingSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input required type="text" placeholder="First Name" value={shippingDetails.firstName} onChange={e => setShippingDetails({...shippingDetails, firstName: e.target.value})} className="bg-transparent border border-luxury-gold/30 p-3 text-sm focus:border-luxury-gold focus:outline-none transition-colors" />
                    <input required type="text" placeholder="Last Name" value={shippingDetails.lastName} onChange={e => setShippingDetails({...shippingDetails, lastName: e.target.value})} className="bg-transparent border border-luxury-gold/30 p-3 text-sm focus:border-luxury-gold focus:outline-none transition-colors" />
                  </div>
                  <input required type="text" placeholder="Address" value={shippingDetails.address} onChange={e => setShippingDetails({...shippingDetails, address: e.target.value})} className="w-full bg-transparent border border-luxury-gold/30 p-3 text-sm focus:border-luxury-gold focus:outline-none transition-colors" />
                  <div className="grid grid-cols-2 gap-4">
                    <input required type="text" placeholder="City" value={shippingDetails.city} onChange={e => setShippingDetails({...shippingDetails, city: e.target.value})} className="bg-transparent border border-luxury-gold/30 p-3 text-sm focus:border-luxury-gold focus:outline-none transition-colors" />
                    <input required type="text" placeholder="Country (e.g., France, USA)" value={shippingDetails.country} onChange={e => setShippingDetails({...shippingDetails, country: e.target.value})} className="bg-transparent border border-luxury-gold/30 p-3 text-sm focus:border-luxury-gold focus:outline-none transition-colors" />
                  </div>
                  <button type="submit" className="mt-6 bg-luxury-cream text-luxury-midnight px-8 py-3 text-xs tracking-widest font-bold hover:bg-luxury-gold transition-colors duration-300">
                    CONTINUE TO PAYMENT
                  </button>
                </form>
              ) : (
                <div className="text-sm text-luxury-linen">
                  <p>{shippingDetails.firstName} {shippingDetails.lastName}</p>
                  <p>{shippingDetails.address}, {shippingDetails.city}, {shippingDetails.country}</p>
                  <button onClick={() => setCurrentStep("shipping")} className="text-luxury-gold text-xs tracking-widest mt-4 underline underline-offset-4">EDIT</button>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Payment */}
          {currentStep !== "success" && (
            <div className={`p-6 border ${currentStep === "payment" ? "border-luxury-gold shadow-sm" : "border-luxury-gold/20 opacity-60"}`}>
              <h2 className="text-xl font-serif text-luxury-cream tracking-widest mb-6">2. SECURE PAYMENT</h2>
              {currentStep === "payment" ? (
                <form onSubmit={handlePaymentSubmit} className="space-y-4">
                  <p className="text-xs text-luxury-gold/80 mb-4 tracking-widest">THIS IS A SIMULATOR. NO REAL DATA IS PROCESSED.</p>
                  <input required type="text" placeholder="Card Number (Mock)" className="w-full bg-transparent border border-luxury-gold/30 p-3 text-sm focus:border-luxury-gold focus:outline-none transition-colors font-mono" />
                  <div className="grid grid-cols-2 gap-4">
                    <input required type="text" placeholder="MM/YY" className="bg-transparent border border-luxury-gold/30 p-3 text-sm focus:border-luxury-gold focus:outline-none transition-colors font-mono" />
                    <input required type="text" placeholder="CVC" className="bg-transparent border border-luxury-gold/30 p-3 text-sm focus:border-luxury-gold focus:outline-none transition-colors font-mono" />
                  </div>
                  <button type="submit" className="mt-6 bg-luxury-cream text-luxury-midnight px-8 py-3 text-xs tracking-widest font-bold hover:bg-luxury-gold transition-colors duration-300">
                    REVIEW ORDER
                  </button>
                </form>
              ) : currentStep === "review" ? (
                <div className="text-sm text-luxury-linen flex justify-between items-center">
                  <p>Payment method securely tokenized (Simulator)</p>
                  <button onClick={() => setCurrentStep("payment")} className="text-luxury-gold text-xs tracking-widest underline underline-offset-4">EDIT</button>
                </div>
              ) : null}
            </div>
          )}

          {/* Step 3: Success State */}
          {currentStep === "success" && (
            <div className="text-center py-16 border border-luxury-gold bg-luxury-gold/5">
              <h2 className="text-3xl font-serif text-luxury-gold tracking-[0.2em] mb-4">ORDER CONFIRMED</h2>
              <p className="text-luxury-linen tracking-widest mb-8 text-sm">Your atelier request has been received.</p>
              <p className="text-luxury-cream text-xs tracking-widest leading-relaxed max-w-md mx-auto mb-8 border-t border-b border-luxury-gold/20 py-4">
                A mock trigger has initiated your automated luxury tracking email. 
                Our artisans will begin preparing your garments momentarily.
              </p>
              <Link href="/products" className="bg-luxury-gold text-luxury-midnight px-8 py-3 text-xs tracking-[0.2em] font-bold hover:bg-luxury-cream transition-colors duration-300">
                RETURN TO BOUTIQUE
              </Link>
            </div>
          )}
        </div>

        {/* Right Column: Order Summary */}
        {currentStep !== "success" && (
          <div className="lg:col-span-1">
            <div className="bg-luxury-midnight border border-luxury-gold/30 p-6 sticky top-32">
              <h2 className="text-lg font-serif text-luxury-gold tracking-[0.2em] mb-6">ORDER SUMMARY</h2>
              
              <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                {state.items.map((item) => (
                  <div key={item.id} className="flex space-x-4">
                    <div className="relative w-16 h-20 bg-luxury-midnight/50 flex-shrink-0 border border-luxury-gold/10">
                      {item.image_url && (
                        <Image src={item.image_url} alt={item.name} fill className="object-cover" />
                      )}
                    </div>
                    <div className="flex-grow flex flex-col justify-between">
                      <p className="text-xs tracking-widest text-luxury-cream uppercase">{item.name}</p>
                      <p className="text-xs text-luxury-linen">Qty: {item.quantity}</p>
                      <p className="text-sm font-serif text-luxury-gold">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-luxury-gold/20 pt-4 space-y-3 text-sm tracking-widest text-luxury-linen">
                <div className="flex justify-between">
                  <span>SUBTOTAL</span>
                  <span>${state.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>SHIPPING</span>
                  <span>{currentStep === "shipping" ? "Calculated next step" : `$${state.shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>TAXES (Est.)</span>
                  <span>{currentStep === "shipping" ? "Calculated next step" : `$${state.tax.toFixed(2)}`}</span>
                </div>
                <div className="border-t border-luxury-gold/20 pt-4 flex justify-between text-luxury-gold font-serif text-lg">
                  <span>TOTAL</span>
                  <span>${state.total.toFixed(2)}</span>
                </div>
              </div>

              {currentStep === "review" && (
                <button 
                  onClick={handlePlaceOrder}
                  disabled={isLoading}
                  className="w-full mt-8 bg-luxury-gold text-luxury-midnight py-4 text-xs tracking-[0.25em] font-bold hover:bg-luxury-cream transition-all duration-300 disabled:opacity-50 flex justify-center items-center"
                >
                  {isLoading ? "PROCESSING..." : "CONFIRM ORDER"}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
