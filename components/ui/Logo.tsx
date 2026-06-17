"use client";

import React from "react";
import Image from "next/image";

interface LogoProps {
  className?: string;
  showText?: boolean; // Maintained for type compatibility but ignored
  inverseColors?: boolean; // If true, inverts dark text to white
}

export default function Logo({ className = "w-full h-auto" }: LogoProps) {
  return (
    <Image
      src="/logo/logo-transparent.webp"
      alt="Royal Meaning Logo"
      width={631}
      height={471}
      priority
      className={`${className} object-contain transition-all duration-300`}
    />
  );
}
