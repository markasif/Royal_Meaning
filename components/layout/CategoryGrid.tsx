"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useCartStore } from "@/store/cart";
import SectionHeading from "../ui/SectionHeading";

interface CategoryItem {
  id: string;
  name: string;
  image: string;
  linkText: string;
}

export default function CategoryGrid() {
  const setSelectedCategory = useCartStore((state) => state.setSelectedCategory);

  const categories: CategoryItem[] = [
    {
      id: "women",
      name: "Women",
      image: "/dress/a_professional.webp",
      linkText: "WOMEN"
    },
    {
      id: "men",
      name: "Men",
      image: "/dress/men.webp",
      linkText: "MEN'S COLLECTION"
    },
    {
      id: "child",
      name: "Child",
      image: "/dress/child.webp",
      linkText: "KIDS RANGE"
    }
  ];

  return (
    <section className="w-full bg-[#f9f7f2] dark:bg-[#121613] py-4 md:py-6 lg:py-8 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <SectionHeading
          title={
            <>
              SHOP BY <br className="sm:hidden" /> CATEGORY
            </>
          }
        />

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
              className="flex flex-col items-center"
            >
              <Link
                href="#catalog-section"
                onClick={() => setSelectedCategory(cat.id)}
                className="group w-full flex flex-col items-center space-y-3"
              >
                {/* Image Container */}
                <div className="relative w-full aspect-[2/3] overflow-hidden shadow-md border border-gray-100 bg-white">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-300 z-10" />
                </div>

                {/* Text Label */}
                <span className="text-[10px] md:text-xs font-serif font-black tracking-[0.2em] text-black dark:text-white group-hover:text-gold-550 transition-colors uppercase pt-1 text-center">
                  {cat.linkText}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
