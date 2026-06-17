import React from "react";

interface SectionHeadingProps {
  title: React.ReactNode;
  badge?: string;
  description?: string;
  centered?: boolean;
  className?: string;
  titleColor?: string;
  badgeColor?: string;
  lineColor?: string;
  descriptionColor?: string;
}

export default function SectionHeading({
  title,
  badge,
  description,
  centered = true,
  className = "",
  titleColor = "text-forest-950 dark:text-white",
  badgeColor = "text-gold-550 dark:text-gold-400",
  lineColor = "bg-gold-400",
  descriptionColor = "text-forest-650 dark:text-forest-300",
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-8 ${
        centered ? "text-center" : "text-left"
      } ${className}`}
    >
      {badge && (
        <span className={`text-[10px] md:text-xs font-black tracking-[0.25em] uppercase block mb-2 ${badgeColor}`}>
          {badge}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-serif font-normal tracking-wide uppercase leading-none ${titleColor}`}>
        {title}
      </h2>
      <div
        className={`w-12 h-[2px] mt-3 ${lineColor} ${
          centered ? "mx-auto" : "mr-auto"
        }`}
      />
      {description && (
        <p className={`text-xs md:text-sm max-w-2xl mt-4 leading-relaxed ${descriptionColor} ${
          centered ? "mx-auto" : ""
        }`}>
          {description}
        </p>
      )}
    </div>
  );
}
