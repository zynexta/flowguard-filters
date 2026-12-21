import React from "react";
import Image from "next/image";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#171717] border-b-4 border-[#D71920] py-12 sm:py-14 text-white">
      {/* Right-aligned product studio visual */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center sm:object-right opacity-75"
      />
      {/* Directional dark scrim for sharp text contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#121212] via-[#121212]/90 to-[#121212]/40" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center border-l-4 border-[#D71920] pl-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D71920]">
              {eyebrow}
            </span>
          </div>
          <h1 className="mt-2.5 text-3xl font-black uppercase tracking-tight sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-300">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
