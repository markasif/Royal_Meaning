"use client";

import React, { useState, useEffect } from "react";
import { useCartStore } from "@/store/cart";
import { Product } from "@/types";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// The Dress Collection item definition
const DRESS_PRODUCT: Product = {
  id: "royal-dress-1",
  name: "Royal Crown Cream Linen Dress",
  description: "A majestic long dress in cream organic linen, featuring a statement hand-embroidered gold crown insignia on the chest.",
  price: 245.00,
  image: "ladies_design",
  category: "women"
};

const CAMPAIGN_IMAGES = [
  "/dress/a_professional.webp",
  "/dress/men.webp",
  "/dress/child.webp"
];

export default function HeroLinen() {
  const addToCart = useCartStore((state) => state.addToCart);
  const [imageIndex, setImageIndex] = useState(0);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImageIndex((prev) => (prev + 1) % CAMPAIGN_IMAGES.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImageIndex((prev) => (prev - 1 + CAMPAIGN_IMAGES.length) % CAMPAIGN_IMAGES.length);
  };

  // Autoplay slider images
  useEffect(() => {
    const timer = setInterval(() => {
      setImageIndex((prev) => (prev + 1) % CAMPAIGN_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-[#eae6dc] dark:bg-[#0c120e] mt-[110px] lg:mt-[145px]">
      {/* Background Linen Texture Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center mix-blend-multiply opacity-[0.22] pointer-events-none select-none" 
        style={{ backgroundImage: "url('/dress/linen.webp')" }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-6 relative z-10">
        {/* Desktop Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Responsive Flex ordering to match both screens */}
          <div className="lg:col-span-6 flex flex-col items-start text-left space-y-5 lg:space-y-7">
            
            {/* 1. Headline: "ROYAL MEANING" - Styled in Bodoni Moda */}
            <div className="order-1 space-y-2 select-text">
              <h1 className="text-4xl sm:text-5xl lg:text-[76px] font-serif font-normal tracking-tight leading-[1.08] text-forest-950 dark:text-white uppercase leading-none">
                ROYAL <br />
                MEANING
              </h1>
            </div>

            {/* 2. Tagline: "WHERE SON MEETS DAD" in gold accent */}
            <div className="order-2 flex items-center gap-2 select-none">
              <span className="w-4 h-[1px] bg-gold-400 hidden lg:inline" />
              <span className="text-[10px] md:text-[11px] font-bold tracking-[0.25em] uppercase text-gold-550 dark:text-gold-400">
                WHERE SON MEETS DAD
              </span>
            </div>

            {/* 3. Description: "Experience the uncompromising luxury..." (Hidden on mobile) */}
            <p className="order-3 text-xs md:text-sm text-black dark:text-white max-w-md leading-relaxed font-sans font-medium hidden lg:block select-text">
              Experience the uncompromising luxury of heritage organic linen. Crafted with custom hand-embroidered gold crown insignia, designed for longevity, and rooted in family legacy.
            </p>

            {/* 4. CTA Button: "SHOP THE COLLECTION" in Rust Brown */}
            <button
              onClick={() => addToCart(DRESS_PRODUCT, 1)}
              className="order-4 w-full sm:w-auto px-8 py-4 bg-[#b25a38] hover:bg-[#964a2e] text-white text-[10px] tracking-[0.25em] font-black uppercase transition-colors shadow-md cursor-pointer"
            >
              SHOP THE COLLECTION
            </button>
          </div>

          {/* Right Column: Sliding Campaign Images */}
          <div className="lg:col-span-6 flex justify-center w-full select-none">
            <div className="relative w-full max-w-sm lg:max-w-md aspect-[3/4] overflow-hidden shadow-xl border border-[#d2cbba]/30 group/slider">
              
              {/* Slider image with Framer Motion crossfade */}
              <div className="absolute inset-0 w-full h-full">
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={imageIndex}
                    src={CAMPAIGN_IMAGES[imageIndex]}
                    alt="Eternal Linen Campaign"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                </AnimatePresence>
              </div>

              {/* Slider overlay vignette for premium feel */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />

              {/* Subtle navigation arrows (fade-in on hover) */}
              <button
                onClick={prevImage}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/90 dark:bg-black/20 dark:hover:bg-forest-950/80 text-forest-950 dark:text-white hover:text-[#b25a38] border border-white/10 hover:border-[#b25a38]/20 hover:scale-105 opacity-30 hover:opacity-100 group-hover/slider:opacity-60 transition-all duration-300 z-20 cursor-pointer"
                aria-label="Previous Campaign Image"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
              </button>

              <button
                onClick={nextImage}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/90 dark:bg-black/20 dark:hover:bg-forest-950/80 text-forest-950 dark:text-white hover:text-[#b25a38] border border-white/10 hover:border-[#b25a38]/20 hover:scale-105 opacity-30 hover:opacity-100 group-hover/slider:opacity-60 transition-all duration-300 z-20 cursor-pointer"
                aria-label="Next Campaign Image"
              >
                <ChevronRight className="w-5 h-5 stroke-[2.5]" />
              </button>

              {/* Slider Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
                {CAMPAIGN_IMAGES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setImageIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === imageIndex ? "w-6 bg-white" : "w-1.5 bg-white/45"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
