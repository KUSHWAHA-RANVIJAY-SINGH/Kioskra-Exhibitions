import React from "react";
import { Metadata } from "next";
import PortfolioGalleryClient from "@/components/PortfolioGalleryClient";
import { portfolioImages } from "@/lib/portfolioData";

export const metadata: Metadata = {
  title: "Our Portfolio | Kioskra Exhibitions",
  description:
    "Selected exhibition stall designs and brand experiences by Kioskra Exhibitions.",
  keywords: [
    "exhibition portfolio",
    "stalls gallery",
    "Kioskra portfolio",
    "exhibition stall design",
    "custom fabrication",
    "BKC Mumbai",
    "Pragati Maidan Delhi",
    "BIEC Bengaluru",
  ],
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-white text-[#171717] pt-24 md:pt-28">
      <section className="px-[3.2%] pt-8 sm:pt-12 pb-7 sm:pb-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h1 className="m-0 font-sans font-medium text-[clamp(2.375rem,6vw,4.75rem)] leading-[1.02] tracking-[-0.045em] text-[#171717]">
          Our Portfolio.
        </h1>
        <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-[#777777] sm:text-right">
          Exhibition Design &amp; Execution
        </p>
      </section>

      <section className="px-[3.2%]">
        <PortfolioGalleryClient images={portfolioImages} />
      </section>

      <section className="px-4 py-14 sm:py-20 text-center">
        <p className="m-0 text-xs uppercase tracking-[0.2em] text-[#777777]">
          That&apos;s not all
        </p>
        <h2 className="mt-3 mb-0 font-sans font-medium text-[clamp(1.56rem,4vw,2.625rem)] tracking-[-0.03em] text-[#171717]">
          And many more...
        </h2>
      </section>
    </div>
  );
}
