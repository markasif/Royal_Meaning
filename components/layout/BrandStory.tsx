"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Logo from "../ui/Logo";

export default function BrandStory() {
  return (
    <section className="w-full bg-[#f9f7f2] dark:bg-[#121613] py-4 md:py-6 lg:py-8 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          
          {/* Left Column: Macro Linen Texture with Crown Embroidery Effect */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 90, damping: 20 }}
            className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-[#d2cbba]/30 group"
          >
            {/* Background Linen Texture Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700 select-none pointer-events-none"
              style={{ backgroundImage: "url('/dress/crafting.webp')" }}
            />
            {/* Golden Crown Insignia floating in the center */}
            <div className="absolute bottom-2 right-2 flex flex-col items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-[#fcfbfa]/95 shadow-lg flex items-center justify-center border border-gold-400/30 group-hover:scale-110 transition-transform duration-500">
                <Logo showText={false} className="w-14 text-gold-500" />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Sophisticated Paragraph Copy & Link button */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 90, damping: 20, delay: 0.1 }}
            className="flex flex-col items-start space-y-5 lg:space-y-6 select-text"
          >
            <span className="text-[10px] md:text-xs font-black tracking-[0.25em] text-gold-550 uppercase">
              The Royal Meaning
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-normal tracking-tight text-forest-950 dark:text-white uppercase leading-none">
              A Legacy Woven <br /> In French Flax
            </h2>
            
            <div className="w-12 h-[2px] bg-gold-400" />
            
            <p className="text-xs md:text-sm text-forest-950 dark:text-forest-200 leading-relaxed font-sans font-medium max-w-lg">
              We believe that clothing is more than just thread and fabric—it is an enduring legacy passed down through family bonds. Our commitment to 100% organic European flax ensures that every garment is highly breathable, sustainable, and pre-washed for ultimate softness against the skin. 
            </p>
            <p className="text-xs md:text-sm text-forest-950 dark:text-forest-200 leading-relaxed font-sans font-normal max-w-lg">
              From hand-embroidered crown insignia details to custom tailored coordinates, we design each collection to withstand active lifestyles while preserving classic Italian-inspired elegance. Welcome to the Linen Forest.
            </p>
            
            <Link
              href="#catalog-section"
              className="px-6 py-3.5 border-2 border-forest-950 dark:border-white hover:bg-forest-950 dark:hover:bg-white hover:text-white dark:hover:text-forest-950 text-forest-950 dark:text-white text-[10px] tracking-[0.25em] font-black uppercase transition-all duration-300 shadow-sm cursor-pointer select-none"
            >
              Read Our Story
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
