"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PortfolioGalleryClient from "@/components/PortfolioGalleryClient";
import { portfolioImages } from "@/lib/portfolioData";

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 sm:py-28 bg-white text-dark border-t border-stone">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col gap-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-warm text-dark text-[11px] font-bold uppercase tracking-widest w-fit border border-stone">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-blue inline-block" />
              Selected Portfolio
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-dark tracking-tight leading-tight">
              Our <span className="font-serif-italic text-accent-blue">Portfolio</span>
            </h2>
          </div>
          <p className="text-sm text-dark/70 max-w-md leading-relaxed font-medium">
            Selected exhibition stall designs and brand experiences crafted and executed by Kioskra Exhibitions across India.
          </p>
        </div>

        {/* 3-Column Portfolio Preview Grid with Full 21-Image Lightbox */}
        <PortfolioGalleryClient images={portfolioImages} previewCount={9} />

        {/* View All CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <p className="text-xs uppercase tracking-[0.18em] text-dark/50 font-semibold">
            Showing 9 of {portfolioImages.length} projects — and many more...
          </p>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-dark hover:bg-accent-blue text-white text-xs font-bold uppercase tracking-widest transition-colors duration-300 shadow-sm"
          >
            <span>View Full Portfolio</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
