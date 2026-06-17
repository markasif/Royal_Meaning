"use client";

import React, { useState, useEffect } from "react";
import { useCartStore } from "@/store/cart";
import { ShoppingBag, X, Plus, Minus, Trash2, Search, Heart, User, Menu, ChevronDown, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";
import Logo from "../ui/Logo";

export default function Navbar() {
  const { 
    items, 
    isOpen, 
    toggleCart, 
    setCartOpen, 
    updateQuantity, 
    removeFromCart, 
    setCheckoutOpen,
    setSelectedCategory,
    wishlist
  } = useCartStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Wishlist item count (dynamic)
  const wishlistCount = wishlist.length;

  // Monitor scroll height and handle theme initialization on mount
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);

    // Initial theme setup
    const savedTheme = localStorage.getItem("theme");
    const isDark = savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);
    if (isDark) {
      document.documentElement.classList.add("dark");
      setTheme("dark");
    } else {
      document.documentElement.classList.remove("dark");
      setTheme("light");
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    if (theme === "light") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setTheme("dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setTheme("light");
    }
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleCheckoutClick = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex flex-col w-full shadow-sm select-none">
        {/* 1. Top Announcement Bar: Black background, centered text */}
        <div className="bg-black dark:bg-white text-white dark:text-black py-2 px-4 text-center text-[10px] md:text-xs font-bold tracking-[0.08em] select-none border-b border-black">
          <Link href="#" className="hover:underline">
            EXTRA 20% OFF ON ALL NEW SEASON STYLES. USE CODE:NEW20
          </Link>
        </div>

        {/* 2. Main Header Row: Centered Logo & Right Utilities */}
        <div className="w-full bg-white dark:bg-[#0c0e0c] py-3.5 transition-all duration-300 relative border-b border-gray-100 dark:border-forest-900/30">
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
            {/* Left Col: Responsive Menu toggle and search bar overlay */}
            <div className="flex items-center gap-3 w-1/3">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-full hover:bg-gray-50 dark:hover:bg-forest-900/40 text-gray-800 dark:text-forest-100 cursor-pointer"
                aria-label="Toggle Mobile Menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: "220px", opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-forest-50/50 dark:bg-forest-900/20 border border-forest-100 dark:border-forest-900 relative"
                  >
                    <Search className="w-3.5 h-3.5 text-black shrink-0" />
                    <input
                      type="text"
                      placeholder="Search linens..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-transparent text-xs text-black placeholder-black/50 focus:outline-none w-full pr-6"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery("");
                      }}
                      className="absolute right-2.5 p-0.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-gray-500 hover:text-black cursor-pointer transition-colors flex items-center justify-center"
                      aria-label="Close Search"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Center Col: Centered Brand Logo */}
            <div className="flex justify-center w-1/3 absolute left-1/2 -translate-x-1/2">
              <Link href="/">
                <Logo showText={true} className="h-14 md:h-16 w-auto text-forest-900 dark:text-forest-100" />
              </Link>
            </div>

            {/* Right Col: Custom Icons in exact order (Profile, Search, Wishlist, Loyalty, Cart) */}
            <div className="flex items-center justify-end gap-1 md:gap-2.5 w-1/3 text-gray-700 dark:text-forest-150">
              {/* Profile */}
              <button
                className="hidden lg:inline-flex p-2 hover:text-[#a30b2c] dark:hover:text-gold-400 cursor-pointer transition-colors"
                aria-label="Account Login"
              >
                <User className="w-[22px] h-[22px] stroke-[1.5] text-gold-400" />
              </button>

              {/* Search Trigger */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="hidden lg:inline-flex p-2 hover:text-[#a30b2c] dark:hover:text-gold-400 cursor-pointer transition-colors"
                aria-label="Toggle Search Box"
              >
                <Search className="w-[22px] h-[22px] stroke-[1.5] text-gold-400" />
              </button>

              {/* Wishlist with dark blue badge */}
              <button
                className="hidden lg:inline-flex p-2 hover:text-[#a30b2c] dark:hover:text-gold-400 cursor-pointer relative transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="w-[22px] h-[22px] stroke-[1.5] text-gold-400" />
                <span className="absolute top-0 right-0 bg-[#0c2e60] text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-sm select-none">
                  {wishlistCount}
                </span>
              </button>

              {/* Theme Toggle Button */}
              <button
                type="button"
                onClick={toggleTheme}
                className="p-2 hover:text-[#a30b2c] dark:hover:text-gold-400 cursor-pointer transition-colors flex items-center justify-center"
                aria-label="Toggle Dark Theme"
              >
                {theme === "light" ? (
                  <Moon className="w-[22px] h-[22px] stroke-[1.5] text-gold-400" />
                ) : (
                  <Sun className="w-[22px] h-[22px] stroke-[1.5] text-gold-400" />
                )}
              </button>

              {/* Cart Drawer with dark blue badge */}
              <button
                onClick={toggleCart}
                className="p-2 hover:text-[#a30b2c] dark:hover:text-gold-400 cursor-pointer relative transition-colors"
                aria-label="Open Cart"
              >
                <ShoppingBag className="w-[22px] h-[22px] stroke-[1.5] text-gold-400" />
                <AnimatePresence>
                  {totalItems > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute top-0 right-0 bg-[#0c2e60] text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-sm select-none"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        {/* 3. Solid Red Divider Stripe */}
        <div className="w-full h-[3.5px] bg-gold-300" />

        {/* 4. Menu Category List Row: Dark Navy background */}
        <div className="hidden lg:flex w-full bg-forest-950 dark:bg-white py-3 justify-center select-none shadow-md">
          <nav className="flex items-center gap-8 text-[10px] md:text-[11px] font-black tracking-[0.18em] uppercase text-white dark:text-black">
            <Link 
              href="/" 
              onClick={() => setSelectedCategory("all")}
              className="hover:text-gold-400 transition-colors"
            >
              Home
            </Link>
            <Link 
              href="#catalog-section" 
              onClick={() => setSelectedCategory("men")}
              className="hover:text-gold-400 transition-colors flex items-center gap-0.5 group"
            >
              Men <ChevronDown className="w-3.5 h-3.5 text-white/50 dark:text-black/50 group-hover:text-gold-400 transition-colors" />
            </Link>
            <Link 
              href="#catalog-section" 
              onClick={() => setSelectedCategory("women")}
              className="hover:text-gold-400 transition-colors flex items-center gap-0.5 group"
            >
              Women <ChevronDown className="w-3.5 h-3.5 text-white/50 dark:text-black/50 group-hover:text-gold-400 transition-colors" />
            </Link>
            <Link 
              href="#catalog-section" 
              onClick={() => setSelectedCategory("child")}
              className="hover:text-gold-400 transition-colors flex items-center gap-0.5 group"
            >
              Child <ChevronDown className="w-3.5 h-3.5 text-white/50 dark:text-black/50 group-hover:text-gold-400 transition-colors" />
            </Link>
            <Link 
              href="#catalog-section" 
              onClick={() => setSelectedCategory("matching-sets")}
              className="hover:text-gold-400 transition-colors flex items-center gap-0.5 group"
            >
              Matching Sets <ChevronDown className="w-3.5 h-3.5 text-white/50 dark:text-black/50 group-hover:text-gold-400 transition-colors" />
            </Link>
            <Link 
              href="#catalog-section" 
              onClick={() => setSelectedCategory("accessories")}
              className="hover:text-gold-400 transition-colors flex items-center gap-0.5 group"
            >
              Accessories <ChevronDown className="w-3.5 h-3.5 text-white/50 dark:text-black/50 group-hover:text-gold-400 transition-colors" />
            </Link>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/55 lg:hidden"
            />
            {/* Content Drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 250 }}
              className="fixed top-0 left-0 bottom-0 z-50 w-80 bg-white dark:bg-forest-950 p-6 shadow-2xl flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-forest-100 dark:border-forest-900 pb-5">
                <Logo showText={false} className="h-10 w-auto text-forest-900 dark:text-forest-100" />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-full hover:bg-forest-50 dark:hover:bg-forest-900 text-forest-900 dark:text-forest-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Search */}
              <div className="my-6 flex items-center gap-2.5 px-3 py-2 rounded-full bg-forest-50/50 dark:bg-forest-900/20 border border-forest-100 dark:border-forest-900 relative">
                <Search className="w-3.5 h-3.5 text-black dark:text-white shrink-0" />
                <input
                  type="text"
                  placeholder="Search linens..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent text-xs text-black dark:text-white placeholder-black/50 dark:placeholder-white/50 focus:outline-none w-full pr-8 py-1.5"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 p-0.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-gray-550 dark:text-gray-400 hover:text-black dark:hover:text-white cursor-pointer transition-colors flex items-center justify-center"
                    aria-label="Clear Search"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Navigation list */}
              <nav className="flex flex-col gap-6 text-sm font-black tracking-widest uppercase text-forest-900 dark:text-forest-100">
                <Link
                  href="/"
                  onClick={() => {
                    setSelectedCategory("all");
                    setMobileMenuOpen(false);
                  }}
                  className="hover:text-gold-550 border-b border-forest-50 dark:border-forest-900/30 pb-3"
                >
                  Home
                </Link>
                <Link
                  href="#catalog-section"
                  onClick={() => {
                    setSelectedCategory("men");
                    setMobileMenuOpen(false);
                  }}
                  className="hover:text-gold-550 border-b border-forest-50 dark:border-forest-900/30 pb-3"
                >
                  Men
                </Link>
                <Link
                  href="#catalog-section"
                  onClick={() => {
                    setSelectedCategory("women");
                    setMobileMenuOpen(false);
                  }}
                  className="hover:text-gold-550 border-b border-forest-50 dark:border-forest-900/30 pb-3"
                >
                  Women
                </Link>
                <Link
                  href="#catalog-section"
                  onClick={() => {
                    setSelectedCategory("child");
                    setMobileMenuOpen(false);
                  }}
                  className="hover:text-gold-550 border-b border-forest-50 dark:border-forest-900/30 pb-3"
                >
                  Child
                </Link>
                <Link
                  href="#catalog-section"
                  onClick={() => {
                    setSelectedCategory("matching-sets");
                    setMobileMenuOpen(false);
                  }}
                  className="hover:text-gold-550 border-b border-forest-50 dark:border-forest-900/30 pb-3"
                >
                  Matching Sets
                </Link>
                <Link
                  href="#catalog-section"
                  onClick={() => {
                    setSelectedCategory("accessories");
                    setMobileMenuOpen(false);
                  }}
                  className="hover:text-gold-550 pb-3"
                >
                  Accessories
                </Link>
              </nav>

              <div className="mt-auto border-t border-forest-100 dark:border-forest-900 pt-6 space-y-4 font-bold">
                <div className="flex items-center gap-3 text-xs text-forest-750 dark:text-forest-300">
                  <User className="w-4 h-4" /> Account Login
                </div>
                <div className="flex items-center gap-3 text-xs text-forest-750 dark:text-forest-300">
                  <Heart className="w-4 h-4" /> My Wishlist
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Cart Drawer Panel (Zustand & Framer Motion integrated) */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-white dark:bg-forest-950 border-l border-forest-100 dark:border-forest-900 shadow-2xl flex flex-col select-none"
            >
              {/* Header */}
              <div className="p-6 border-b border-forest-100 dark:border-forest-900 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-forest-700 dark:text-gold-400" />
                  <h2 className="text-lg font-black tracking-widest text-forest-900 dark:text-forest-100 uppercase">
                    Your Bag ({totalItems})
                  </h2>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-1.5 rounded-full hover:bg-forest-50 dark:hover:bg-forest-900 text-forest-900 dark:text-forest-100 cursor-pointer border border-forest-100 dark:border-forest-900"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Cart List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-5">
                    <div className="w-16 h-16 rounded-full bg-forest-50 dark:bg-forest-900/30 flex items-center justify-center text-forest-400">
                      <ShoppingBag className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="font-black text-sm tracking-wider uppercase text-forest-900 dark:text-forest-150">
                        Bag is empty
                      </p>
                      <p className="text-xs text-forest-600 dark:text-forest-400 mt-1 max-w-[250px] mx-auto leading-relaxed">
                        Fill your bag with premium linen essentials and classic father-son pairings.
                      </p>
                    </div>
                    <button
                      onClick={() => setCartOpen(false)}
                      className="px-6 py-3 rounded-full bg-forest-900 hover:bg-forest-950 dark:bg-gold-400 dark:hover:bg-gold-550 text-white dark:text-forest-950 text-xs font-black uppercase tracking-widest transition-all cursor-pointer"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex gap-4 border-b border-forest-50 dark:border-forest-900/30 pb-5 last:border-0 last:pb-0"
                    >
                      {/* Product Thumbnail Mockup */}
                      <div className="w-20 h-24 rounded-lg bg-forest-50/50 dark:bg-forest-900/25 border border-forest-100/40 dark:border-forest-900/40 overflow-hidden flex-shrink-0 flex items-center justify-center p-1.5 relative select-none">
                        <div className="w-full h-full rounded bg-gradient-to-b from-forest-800 to-forest-950 dark:from-forest-900 dark:to-forest-950 flex items-center justify-center text-gold-400 text-[10px] font-black uppercase shadow-inner text-center leading-3">
                          {item.product.name.split(" ").slice(1).join(" ").substring(0, 8)}
                        </div>
                      </div>

                      {/* Info & Quantity controls */}
                      <div className="flex-1 flex flex-col justify-between py-0.5 select-text">
                        <div className="space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-extrabold text-xs tracking-wide text-forest-900 dark:text-forest-100 line-clamp-2">
                              {item.product.name}
                            </h3>
                            <p className="text-xs font-black text-forest-900 dark:text-forest-100">
                              {formatCurrency(item.product.price * item.quantity)}
                            </p>
                          </div>
                          <p className="text-[10px] uppercase font-bold text-gold-550 tracking-wider">
                            {item.product.category.replace("-", " ")}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-2 select-none">
                          {/* Quantity selectors */}
                          <div className="flex items-center gap-1 border border-forest-100 dark:border-forest-900 rounded-lg p-0.5 bg-white dark:bg-forest-950">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="p-1 rounded hover:bg-forest-50 dark:hover:bg-forest-900 transition-colors cursor-pointer"
                            >
                              <Minus className="w-3 h-3 text-forest-800 dark:text-forest-200" />
                            </button>
                            <span className="text-[11px] font-black w-6 text-center text-forest-900 dark:text-forest-100">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="p-1 rounded hover:bg-forest-50 dark:hover:bg-forest-900 transition-colors cursor-pointer"
                            >
                              <Plus className="w-3 h-3 text-forest-800 dark:text-forest-200" />
                            </button>
                          </div>

                          {/* Delete Item */}
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="p-1.5 rounded-lg text-forest-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Checkout Summary panel */}
              {items.length > 0 && (
                <div className="p-6 border-t border-forest-100 dark:border-forest-900 bg-forest-50/20 dark:bg-forest-950/40 space-y-4">
                  <div className="space-y-1.5 text-xs font-bold text-forest-650 dark:text-forest-400">
                    <div className="flex justify-between">
                      <span>Standard Shipping</span>
                      <span className="text-forest-900 dark:text-forest-100 font-black">
                        {subtotal >= 150 ? "FREE" : "$15.00"}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-black text-forest-900 dark:text-forest-100 pt-2 border-t border-forest-100/50 dark:border-forest-900/50">
                      <span className="uppercase tracking-wider">Subtotal</span>
                      <span>{formatCurrency(subtotal + (subtotal >= 150 ? 0 : 15))}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckoutClick}
                    className="w-full py-4 rounded-xl bg-forest-900 hover:bg-forest-950 dark:bg-gold-400 dark:hover:bg-gold-550 text-white dark:text-forest-950 font-black uppercase text-xs tracking-[0.2em] text-center transition-all shadow-lg cursor-pointer"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
