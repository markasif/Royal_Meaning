import React from "react";
import { Leaf, HandHeart, Globe } from "lucide-react";

export default function TrustBar() {
  const items = [
    {
      icon: <Leaf className="w-6 h-6 stroke-[1.2] text-gold-550" />,
      text: "100% European Flax Linen"
    },
    {
      icon: <HandHeart className="w-6 h-6 stroke-[1.2] text-gold-550" />,
      text: "Ethically Crafted"
    },
    {
      icon: <Globe className="w-6 h-6 stroke-[1.2] text-gold-550" />,
      text: "Free Global Shipping Over $150"
    }
  ];

  return (
    <section className="w-full bg-[#f9f7f2] dark:bg-[#121613] py-4 md:py-6 lg:py-8 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-around gap-8 md:gap-4">
          {items.map((item, idx) => (
            <div 
              key={idx} 
              className="flex flex-col items-center text-center space-y-2.5 group"
            >
              <div className="w-12 h-12 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                {item.icon}
              </div>
              <span className="text-[10px] md:text-xs font-black tracking-[0.2em] uppercase text-forest-950 dark:text-forest-100">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
