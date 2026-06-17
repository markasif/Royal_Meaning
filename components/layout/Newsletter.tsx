"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="w-full bg-[#964A2E] text-white py-4 md:py-6 lg:py-8 select-none relative overflow-hidden">
      {/* Subtle background overlay representing linen texture */}
      <div 
        className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-[0.12] pointer-events-none select-none" 
        style={{ backgroundImage: "url('/dress/linen.webp')" }}
      />

      <div className="max-w-4xl mx-auto px-4 md:px-8 relative z-10 text-center flex flex-col items-center">
        
        <SectionHeading
          title="Join the Royal Meaning Journal"
          badge="The Journal"
          description="Subscribe to receive 15% off your first order of eternal linen, plus early access to new collections."
          titleColor="text-white"
          badgeColor="text-white/80 tracking-[0.3em]"
          lineColor="bg-white/40"
          descriptionColor="text-white/95 font-medium select-text max-w-xl"
          centered={true}
          className="mb-4"
        />

        {/* Interactive Signup Form */}
        <div className="w-full max-w-md select-text">
          {submitted ? (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center justify-center space-y-2 py-4"
            >
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white border border-white/25">
                <Check className="w-5 h-5" />
              </div>
              <span className="text-xs font-black tracking-widest uppercase">
                Welcome to the Journal
              </span>
              <p className="text-[10px] text-white/70">
                Your 15% discount code has been sent to your inbox.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="w-full pt-3">
              {/* Minimal Line Input with Embedded Button */}
              <div className="relative flex items-center border-b border-white/30 focus-within:border-white transition-colors duration-300">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent w-full text-left text-xs md:text-sm text-white placeholder-white/45 py-3 pr-24 focus:outline-none font-medium"
                  aria-label="Email Address"
                />
                <button
                  type="submit"
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-[10px] tracking-[0.2em] font-black uppercase text-white hover:text-white/80 transition-colors py-2 cursor-pointer"
                >
                  Subscribe
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
