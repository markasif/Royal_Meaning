"use client";

import React, { useState, useMemo } from "react";
import { useCartStore } from "@/store/cart";
import { PRODUCTS, CATEGORIES, StoreProduct } from "@/lib/products";
import { ShoppingBag, Star, SlidersHorizontal, Check, Search, ChevronDown, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { formatCurrency } from "@/lib/utils";

export default function Catalog() {
  const { addToCart, selectedCategory, setSelectedCategory } = useCartStore();

  // States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number>(200); // Max price limit
  const [sortBy, setSortBy] = useState("bestselling");
  
  // Track selected size per product card
  const [productSizes, setProductSizes] = useState<Record<string, string>>({});
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Available Sizes in Catalog for filtering
  const filterSizes = ["S", "M", "L", "XL", "4Y", "6Y", "8Y", "10Y", "12Y"];
  
  // Available Colors for filtering
  const filterColors = [
    { name: "Forest Green", hex: "#004225" },
    { name: "Gold", hex: "#d4af37" },
    { name: "White", hex: "#ffffff" },
    { name: "Sandstone", hex: "#d0cca7" },
    { name: "Ocean Blue", hex: "#8fb5c4" },
    { name: "Linen Cream", hex: "#f4f3eb" },
    { name: "Tan Brown", hex: "#8b5a2b" },
    { name: "Black", hex: "#111111" }
  ];

  // Helper toggle functions
  const toggleSizeFilter = (size: string) => {
    setSelectedSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const toggleColorFilter = (color: string) => {
    setSelectedColors(prev => 
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  const handleSelectSizeForProduct = (productId: string, size: string) => {
    setProductSizes(prev => ({ ...prev, [productId]: size }));
  };

  const clearAllFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceRange(200);
    setSortBy("bestselling");
  };

  // Filtered & Sorted Products Memo
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Category Filter
    if (selectedCategory !== "all") {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Search Query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
      );
    }

    // Price Filter
    result = result.filter(p => p.price <= priceRange);

    // Sizes Filter
    if (selectedSizes.length > 0) {
      result = result.filter(p => 
        p.sizes.some(size => selectedSizes.includes(size))
      );
    }

    // Colors Filter
    if (selectedColors.length > 0) {
      result = result.filter(p => 
        p.colors.some(c => selectedColors.includes(c.name))
      );
    }

    // Sorting
    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "bestselling") {
      result.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
    }

    return result;
  }, [selectedCategory, searchQuery, selectedSizes, selectedColors, priceRange, sortBy]);

  const handleQuickAdd = (product: StoreProduct) => {
    // Determine selected size (default to first size if not selected)
    const selectedSize = productSizes[product.id] || product.sizes[0];
    
    // Add to cart with modified ID/Name to represent size separate checkout items
    const cartProduct = {
      ...product,
      id: `${product.id}-${selectedSize}`,
      name: `${product.name} (Size ${selectedSize})`,
    };
    
    addToCart(cartProduct, 1);
  };

  return (
    <section id="catalog-section" className="py-4 md:py-6 lg:py-8 bg-white dark:bg-forest-950 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-24">
      {/* Filtering header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-forest-100 dark:border-forest-900 pb-6 mb-8 gap-4">
        <div>
          <h2 className="text-xl font-black tracking-widest text-forest-900 dark:text-forest-100 uppercase font-serif">
            The Linen Catalog
          </h2>
          <p className="text-xs text-forest-600 dark:text-forest-400 mt-1">
            Displaying {filteredProducts.length} of {PRODUCTS.length} premium essentials
          </p>
        </div>

        {/* Sort & Filter controls */}
        <div className="flex items-center gap-3 self-end md:self-auto">
          {/* Sorting */}
          <div className="flex items-center gap-2 border border-forest-200 dark:border-forest-850 px-4 py-2 rounded-xl text-xs font-bold text-forest-800 dark:text-forest-200">
            <span className="text-forest-450 uppercase tracking-wider">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent font-black uppercase tracking-wider focus:outline-none cursor-pointer border-0 p-0 text-forest-900 dark:text-forest-50"
            >
              <option value="bestselling" className="dark:bg-forest-900 text-forest-900 dark:text-white">Bestselling</option>
              <option value="price-low" className="dark:bg-forest-900 text-forest-900 dark:text-white">Price: Low to High</option>
              <option value="price-high" className="dark:bg-forest-900 text-forest-900 dark:text-white">Price: High to Low</option>
              <option value="rating" className="dark:bg-forest-900 text-forest-900 dark:text-white">Customer Rating</option>
            </select>
          </div>

          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden flex items-center gap-2 border border-forest-200 dark:border-forest-850 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest text-forest-900 dark:text-forest-50 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* SIDEBAR FILTERS (Desktop) */}
        <aside className="hidden lg:block space-y-8 pr-4 border-r border-forest-100/50 dark:border-forest-900/40 self-start">
          {/* Search bar */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-black tracking-widest text-forest-900 dark:text-forest-100 uppercase">Search</h3>
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-forest-50/50 dark:bg-forest-900/10 border border-forest-100 dark:border-forest-900">
              <Search className="w-4 h-4 text-forest-450" />
              <input
                type="text"
                placeholder="Find a style..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-xs text-forest-900 dark:text-forest-100 focus:outline-none w-full"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")}>
                  <X className="w-3.5 h-3.5 text-forest-400" />
                </button>
              )}
            </div>
          </div>

          {/* Category List */}
          <div className="space-y-3">
            <h3 className="text-xs font-black tracking-widest text-forest-900 dark:text-forest-100 uppercase">Category</h3>
            <div className="flex flex-col gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`text-left text-xs uppercase tracking-wider py-1 font-bold transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? "text-gold-550 pl-2 border-l-2 border-gold-400 font-extrabold"
                      : "text-forest-700 dark:text-forest-300 hover:text-gold-550 hover:pl-1"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-3.5">
            <div className="flex justify-between items-center text-xs font-black tracking-widest uppercase text-forest-900 dark:text-forest-100">
              <h3>Max Price</h3>
              <span className="text-gold-550">{formatCurrency(priceRange)}</span>
            </div>
            <input
              type="range"
              min="40"
              max="200"
              step="5"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-forest-900 dark:accent-gold-400 h-1 bg-forest-100 dark:bg-forest-900 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Sizing Filters */}
          <div className="space-y-3.5">
            <h3 className="text-xs font-black tracking-widest text-forest-900 dark:text-forest-100 uppercase">Sizes</h3>
            <div className="flex flex-wrap gap-1.5">
              {filterSizes.map(size => {
                const active = selectedSizes.includes(size);
                return (
                  <button
                    key={size}
                    onClick={() => toggleSizeFilter(size)}
                    className={`h-9 w-9 rounded-lg text-[10px] font-black border transition-all cursor-pointer flex items-center justify-center ${
                      active
                        ? "bg-forest-900 text-white border-forest-900 dark:bg-gold-400 dark:text-forest-950 dark:border-gold-400"
                        : "border-forest-200 dark:border-forest-850 hover:border-forest-900 dark:hover:border-white text-forest-800 dark:text-forest-350"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Filters */}
          <div className="space-y-3.5">
            <h3 className="text-xs font-black tracking-widest text-forest-900 dark:text-forest-100 uppercase">Color</h3>
            <div className="flex flex-wrap gap-2.5">
              {filterColors.map(color => {
                const active = selectedColors.includes(color.name);
                return (
                  <button
                    key={color.name}
                    onClick={() => toggleColorFilter(color.name)}
                    className="group flex items-center gap-1.5 cursor-pointer text-[10px] uppercase font-bold text-forest-750 dark:text-forest-350 hover:text-gold-550 transition-colors"
                  >
                    <span
                      style={{ backgroundColor: color.hex }}
                      className={`w-5 h-5 rounded-full border border-forest-200/50 shadow-sm relative flex items-center justify-center`}
                    >
                      {active && <Check className="w-3 h-3 text-white mix-blend-difference" />}
                    </span>
                    {color.name.split(" ")[0]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reset Filters */}
          <button
            onClick={clearAllFilters}
            className="w-full py-2.5 text-center rounded-xl border border-forest-200 dark:border-forest-850 text-xs font-black uppercase tracking-widest text-forest-700 dark:text-forest-300 hover:bg-forest-50 dark:hover:bg-forest-900 transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </aside>

        {/* PRODUCTS GRID (Main Column) */}
        <div className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center space-y-4">
              <div className="text-4xl text-forest-300">🔍</div>
              <h3 className="text-base font-black uppercase tracking-wider text-forest-900 dark:text-forest-100">No styles found</h3>
              <p className="text-xs text-forest-600 dark:text-forest-450 max-w-sm mx-auto leading-relaxed">
                We couldn't find matches matching your active filters. Try loosening your selection or resetting queries.
              </p>
              <button
                onClick={clearAllFilters}
                className="mt-2 px-5 py-2.5 rounded-full bg-forest-900 text-white dark:bg-gold-400 dark:text-forest-950 font-black uppercase text-[10px] tracking-wider transition-colors cursor-pointer"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredProducts.map(product => {
                const currentSelectedSize = productSizes[product.id] || "";
                const discount = product.originalPrice 
                  ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                  : 0;

                return (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="group flex flex-col bg-white dark:bg-forest-900/20 border border-forest-100/50 dark:border-forest-900/30 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 relative"
                  >
                    {/* Badge Badges overlays */}
                    <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
                      {product.isBestseller && (
                        <span className="bg-forest-900 text-gold-400 text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded shadow-md">
                          BESTSELLER
                        </span>
                      )}
                      {product.isNew && (
                        <span className="bg-gold-400 text-forest-950 text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded shadow-md">
                          NEW ARRIVAL
                        </span>
                      )}
                      {discount > 0 && (
                        <span className="bg-red-650 text-white text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded shadow-md">
                          {discount}% OFF
                        </span>
                      )}
                    </div>

                    {/* Image Area Mockup */}
                    <div className="relative h-64 bg-forest-50/40 dark:bg-forest-900/25 border-b border-forest-50 dark:border-forest-900/30 overflow-hidden flex items-center justify-center p-6 select-none">
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-forest-100/10 to-gold-400/5 opacity-80" />

                      {/* Shirt Canvas Mockup drawing in CSS */}
                      <div className="relative w-28 h-36 bg-forest-900 dark:bg-forest-950 border border-white/5 rounded-xl flex flex-col justify-between p-3.5 shadow-md group-hover:scale-105 transition-transform duration-500">
                        {/* Gold Collar outline for luxury brand style */}
                        <div className="w-full h-8 bg-forest-950 dark:bg-forest-950 border-b border-gold-400/30 rounded-b-md rounded-t flex justify-center pt-1">
                          <div className="w-1 h-3 bg-gold-400/80 rounded-full" />
                        </div>
                        {/* Little Gold Crown Label logo */}
                        <div className="self-center text-[7px] text-gold-400 tracking-[0.2em] font-black select-none uppercase">
                          ROYAL
                        </div>
                        {/* Shirt bottom hem */}
                        <div className="w-full h-1 bg-white/10 rounded-full" />
                      </div>

                      {/* Size Selector Slides UP on Hover */}
                      <div className="absolute inset-x-0 bottom-0 bg-white/90 dark:bg-forest-950/95 backdrop-blur-sm p-4 border-t border-forest-100/50 dark:border-forest-900/50 flex flex-col items-center translate-y-full group-hover:translate-y-0 transition-transform duration-300 gap-2">
                        <span className="text-[9px] font-black uppercase tracking-widest text-forest-450">Select Sizing</span>
                        <div className="flex flex-wrap gap-1 justify-center">
                          {product.sizes.map(size => {
                            const active = currentSelectedSize === size;
                            return (
                              <button
                                key={size}
                                onClick={() => handleSelectSizeForProduct(product.id, size)}
                                className={`h-7 px-2.5 rounded text-[9px] font-black border transition-all cursor-pointer ${
                                  active
                                    ? "bg-forest-900 text-white border-forest-900 dark:bg-gold-400 dark:text-forest-950 dark:border-gold-400"
                                    : "border-forest-100 dark:border-forest-850 hover:border-forest-900 text-forest-750 dark:text-forest-350 bg-white dark:bg-forest-900"
                                }`}
                              >
                                {size}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Product Text Details */}
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-widest text-gold-550">
                          <span>{product.category.replace("-", " ")}</span>
                          <div className="flex items-center gap-0.5 text-gold-400">
                            <Star className="w-3 h-3 fill-current" />
                            <span className="font-black text-forest-900 dark:text-forest-100">{product.rating}</span>
                          </div>
                        </div>
                        <h3 className="font-extrabold text-sm text-forest-900 dark:text-forest-50 line-clamp-1">
                          {product.name}
                        </h3>
                        <p className="text-[11px] text-forest-650 dark:text-forest-350 line-clamp-2 leading-relaxed">
                          {product.description}
                        </p>
                      </div>

                      {/* Sizing indicator check */}
                      {currentSelectedSize && (
                        <div className="text-[10px] text-forest-800 dark:text-forest-200 font-bold bg-forest-50 dark:bg-forest-900/40 py-1 px-2.5 rounded-md self-start flex items-center gap-1.5 border border-forest-100/50 dark:border-forest-900/40">
                          <Check className="w-3.5 h-3.5 text-gold-550" />
                          <span>Size selected: <strong>{currentSelectedSize}</strong></span>
                        </div>
                      )}

                      {/* Pricing and Action row */}
                      <div className="flex items-center justify-between pt-1 border-t border-forest-50 dark:border-forest-900/20">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-sm font-black text-forest-900 dark:text-forest-100">
                            {formatCurrency(product.price)}
                          </span>
                          {product.originalPrice && (
                            <span className="text-xs text-forest-400 line-through">
                              {formatCurrency(product.originalPrice)}
                            </span>
                          )}
                        </div>

                        <button
                          onClick={() => handleQuickAdd(product)}
                          className="p-2 bg-forest-900 hover:bg-forest-950 dark:bg-gold-400 dark:hover:bg-gold-550 text-white dark:text-forest-950 rounded-xl transition-all shadow-md active:scale-95 cursor-pointer flex items-center justify-center"
                          aria-label={`Add ${product.name} to Cart`}
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* MOBILE FILTER SIDE PANEL OVERLAY */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="fixed top-0 left-0 bottom-0 z-50 w-80 bg-white dark:bg-forest-950 p-6 shadow-2xl overflow-y-auto space-y-8 lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-forest-100 dark:border-forest-900 pb-4">
                <h3 className="text-sm font-black tracking-widest text-forest-900 dark:text-forest-100 uppercase">Filters</h3>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1.5 rounded-full border border-forest-100 dark:border-forest-900 text-forest-900 dark:text-forest-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Mobile Search */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-black uppercase tracking-wider text-forest-450">Search Query</h4>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-forest-50/50 dark:bg-forest-900/10 border border-forest-100 dark:border-forest-900">
                  <Search className="w-4 h-4 text-forest-450" />
                  <input
                    type="text"
                    placeholder="Find a style..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent text-xs text-forest-900 dark:text-forest-100 focus:outline-none w-full"
                  />
                </div>
              </div>

              {/* Mobile Categories */}
              <div className="space-y-2.5">
                <h4 className="text-[10px] font-black uppercase tracking-wider text-forest-450">Category</h4>
                <div className="flex flex-col gap-1.5">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        setMobileFiltersOpen(false);
                      }}
                      className={`text-left text-xs uppercase tracking-wider py-1.5 font-bold transition-all cursor-pointer ${
                        selectedCategory === cat.id
                          ? "text-gold-550 border-l-2 border-gold-400 pl-2 font-extrabold"
                          : "text-forest-700 dark:text-forest-300"
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Price Slider */}
              <div className="space-y-2.5">
                <div className="flex justify-between items-center text-[10px] font-black tracking-widest uppercase text-forest-450">
                  <h4>Max Price</h4>
                  <span className="text-gold-550 font-black">{formatCurrency(priceRange)}</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="200"
                  step="5"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-forest-900 dark:accent-gold-400 h-1 bg-forest-100 dark:bg-forest-900 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Mobile Sizing */}
              <div className="space-y-2.5">
                <h4 className="text-[10px] font-black uppercase tracking-wider text-forest-450">Sizes</h4>
                <div className="flex flex-wrap gap-1.5">
                  {filterSizes.map(size => {
                    const active = selectedSizes.includes(size);
                    return (
                      <button
                        key={size}
                        onClick={() => toggleSizeFilter(size)}
                        className={`h-8 w-8 rounded-lg text-[9px] font-black border transition-all cursor-pointer flex items-center justify-center ${
                          active
                            ? "bg-forest-900 text-white border-forest-900 dark:bg-gold-400 dark:text-forest-950 dark:border-gold-400"
                            : "border-forest-200 dark:border-forest-850 text-forest-800 dark:text-forest-350"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Reset Mobile Button */}
              <button
                onClick={() => {
                  clearAllFilters();
                  setMobileFiltersOpen(false);
                }}
                className="w-full py-3 text-center rounded-xl bg-forest-900 text-white dark:bg-gold-400 dark:text-forest-950 font-black uppercase text-xs tracking-widest cursor-pointer"
              >
                Clear All Filters
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
