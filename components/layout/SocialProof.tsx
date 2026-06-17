"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

interface SocialPost {
  id: number;
  image: string;
  likes: number;
  handle: string;
}

export default function SocialProof() {
  const posts: SocialPost[] = [
    { id: 1, image: "/dress/ladies_design.webp", likes: 341, handle: "@clara_linen" },
    { id: 2, image: "/dress/men.webp", likes: 289, handle: "@dad_and_son_style" },
    { id: 3, image: "/dress/ladies_dress.webp", likes: 412, handle: "@elise_travels" },
    { id: 4, image: "/dress/child.webp", likes: 195, handle: "@little_adventures" },
    { id: 5, image: "/dress/shirt.webp", likes: 304, handle: "@organic_drapes" },
    { id: 6, image: "/dress/a_professional.webp", likes: 521, handle: "@stately_flax" }
  ];

  return (
    <section className="w-full bg-[#f9f7f2] dark:bg-[#121613] py-4 md:py-6 lg:py-8 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Title */}
        <SectionHeading
          title="Styled by You"
          badge="Community Inspiration"
          centered={true}
          className="mb-8"
        />

        {/* 6-Column Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {posts.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, type: "spring", stiffness: 100 }}
              className="relative aspect-square rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-forest-900/10 group cursor-pointer"
            >
              {/* Image */}
              <Image
                src={post.image}
                alt={`Instagram style by ${post.handle}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 16vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />

              {/* Dark Hover Overlay */}
              <div className="absolute inset-0 bg-forest-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white space-y-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6 text-gold-400"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span className="text-[10px] font-black tracking-widest">{post.handle}</span>
                
                <div className="flex items-center gap-1.5 pt-1">
                  <Heart className="w-3.5 h-3.5 text-red-500 fill-current" />
                  <span className="text-[10px] font-bold">{post.likes}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
