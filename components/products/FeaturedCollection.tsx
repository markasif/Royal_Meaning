"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { useCartStore } from "@/store/cart";
import { PRODUCTS, StoreProduct } from "@/lib/products";
import { ChevronLeft, ChevronRight, Star, Heart } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import SectionHeading from "../ui/SectionHeading";

export default function FeaturedCollection() {
  const { addToCart, toggleWishlist, wishlist } = useCartStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  const featuredIds = [
    "royal-dress-1",       
    "royal-skirt-rust", 
    "dad-shirt-sage", 
    "accessory-pillow-set"
  ];

  const featuredProducts = PRODUCTS.filter((p) => featuredIds.includes(p.id))
    .sort((a, b) => featuredIds.indexOf(a.id) - featuredIds.indexOf(b.id));

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const handleQuickAdd = (product: StoreProduct) => {
    // Select first size by default
    const defaultSize = product.sizes[0] || "M";
    const cartProduct = {
      ...product,
      id: `${product.id}-${defaultSize}`,
      name: `${product.name} (Size ${defaultSize})`,
    };
    addToCart(cartProduct, 1);
  };

  return (
    <section className="w-full bg-[#f9f7f2] dark:bg-[#121613] py-4 md:py-6 lg:py-8 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative">
        
        {/* Section Title */}
        <SectionHeading
          title="Featured Bestsellers"
          centered={true}
          className="mb-8"
        />

        {/* Carousel Wrapper Container with centered edge buttons */}
        <div className="relative w-full group/carousel">
          {/* Scroll Left Button */}
          <button
            onClick={() => handleScroll("left")}
            className="absolute -left-2 md:-left-4 top-1/2 -translate-y-1/2 z-15 p-2.5 rounded-full bg-white/90 dark:bg-forest-950/90 text-forest-950 dark:text-white shadow-lg border border-forest-100/50 hover:bg-black hover:scale-105 transition-all opacity-60 hover:opacity-100 cursor-pointer"
            aria-label="Scroll Left"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
          </button>

          {/* Scroll Right Button */}
          <button
            onClick={() => handleScroll("right")}
            className="absolute -right-2 md:-right-4 top-1/2 -translate-y-1/2 z-15 p-2.5 rounded-full bg-white/90 dark:bg-forest-950/90 text-forest-950 dark:text-white shadow-lg border border-forest-100/50 hover:bg-black hover:scale-105 transition-all opacity-60 hover:opacity-100 cursor-pointer"
            aria-label="Scroll Right"
          >
            <ChevronRight className="w-5 h-5 stroke-[2.5]" />
          </button>

          {/* Carousel Viewport Container */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-smooth pb-4 px-2"
          >
          {featuredProducts.map((product) => {
            return (
              <div
                key={product.id}
                className="w-[280px] sm:w-[320px] shrink-0 snap-start group flex flex-col bg-forest-900/10 dark:bg-[#0c0e0c] border border-forest-100/30 dark:border-forest-900/20 p-3 rounded-2xl relative"
              >
                {/* Product Image Frame */}
                <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#f5f2eb] dark:bg-forest-950/40 rounded-xl mb-4 border border-gray-100/50 dark:border-forest-900/10">
                  <Image
                    src={`/dress/${product.image}.webp`}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Wishlist Button Overlay */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product);
                    }}
                    className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/95 dark:bg-forest-950/95 shadow-md border border-forest-100/50 hover:scale-110 active:scale-95 transition-all text-forest-950 dark:text-white hover:text-red-500 cursor-pointer flex items-center justify-center"
                    aria-label={`Toggle ${product.name} Wishlist`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 transition-colors ${
                        wishlist.some((item) => item.id === product.id)
                          ? "fill-red-500 text-red-500"
                          : "text-forest-950 dark:text-white hover:text-red-500"
                      }`}
                    />
                  </button>

                  {/* Rating Badge Overlay */}
                  <div className="absolute bottom-3 left-3 bg-white/90 dark:bg-forest-950/90 backdrop-blur-sm px-2 py-1 rounded flex items-center gap-1 text-[9px] font-bold text-forest-900 dark:text-forest-100 shadow-sm border border-forest-100/35">
                    <Star className="w-2.5 h-2.5 text-gold-500 fill-current" />
                    <span>{product.rating}</span>
                  </div>
                </div>

                {/* Card Info Details */}
                <div className="flex-1 flex flex-col justify-between space-y-3 px-1 select-text">
                  <div className="space-y-1">
                    <h3 className="text-sm font-serif font-bold tracking-tight text-black dark:text-white group-hover:text-gold-550 transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <div className="flex items-baseline gap-1.5 pt-0.5">
                      <span className="text-xs font-black text-forest-900 dark:text-forest-100">
                        {formatCurrency(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-[10px] text-forest-400 dark:text-forest-300 line-through">
                          {formatCurrency(product.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Quick Add CTA Link */}
                  <div className="pt-2 border-t border-forest-100/30 dark:border-forest-900/20 flex items-center justify-between select-none">
                    <button
                      onClick={() => handleQuickAdd(product)}
                      className="text-[10px] md:text-xs font-black tracking-[0.2em] text-forest-900 dark:text-gold-400 hover:text-gold-550 dark:hover:text-gold-500 transition-colors uppercase border-b-2 border-forest-900 dark:border-gold-400 hover:border-gold-550 dark:hover:border-gold-500 pb-0.5 pt-0.5 cursor-pointer"
                    >
                      Quick Add +
                    </button>
                    
                    <span className="text-[9px] uppercase tracking-wider font-extrabold text-forest-450 dark:text-forest-400">
                      {product.sizes.length} Sizes
                    </span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </div>
    </section>
  );
}
