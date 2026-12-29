import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Kioskra Exhibitions",
  description:
    "Kioskra Exhibitions is a Delhi-based 3D exhibition design and execution company creating distinctive brand spaces, exhibition stalls, and turnkey experiences across India.",
  keywords: [
    "about Kioskra",
    "Kioskra Exhibitions",
    "exhibition design Delhi",
    "3D exhibition stall design",
    "turnkey stall fabrication India",
    "brand activations",
  ],
};

const values = [
  {
    title: "Creativity",
    description: "We design experiences that stand out.",
  },
  {
    title: "Commitment",
    description: "We deliver with responsibility and care.",
  },
  {
    title: "Collaboration",
    description: "We grow together with our clients and partners.",
  },
];

const capabilities = [
  "Premium & Standard Exhibition Stalls",
  "Temporary Brand Structures",
  "Experiential Activations",
  "End-to-End Execution",
];

const stats = [
  { value: "150+", label: "Pavilions Delivered" },
  { value: "12+", label: "Global Trade Hubs" },
  { value: "99.4%", label: "On-Time Handover Rate" },
  { value: "100%", label: "Architectural Rigor" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-[#111111] pt-14 sm:pt-16">
      {/* Dark Exhibition Hero Banner (Matches PDF Page 4 reference) */}
      <section className="relative w-full min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] bg-[#0c0d0f] overflow-hidden flex items-end sm:items-center">
        <Image
          src="/images/about-hero.webp"
          alt="Kioskra Exhibitions bespoke white exhibition stall"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center sm:object-right opacity-95"
        />
        {/* Left-to-right dark gradient for crisp text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0b0d]/95 via-[#0a0b0d]/70 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b0d]/80 via-transparent to-[#0a0b0d]/30 pointer-events-none" />

        <div className="relative z-10 max-w-5xl w-full mx-auto px-6 sm:px-10 lg:px-12 py-16 sm:py-20">
          <div className="space-y-4 max-w-lg">
            <div className="text-white/90 text-sm sm:text-base font-medium tracking-wide leading-tight">
              <span className="font-bold text-white block">Kioskra</span>
              <span className="text-white/75 text-xs sm:text-sm tracking-[0.18em] uppercase">
                Exhibitions
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              About <span className="font-light text-white/90">Us</span>
            </h1>
            <p className="text-xs sm:text-sm text-white/70 uppercase tracking-[0.2em] font-medium pt-1">
              Design. Build. Bring Brands to Life.
            </p>
          </div>
        </div>
      </section>

      {/* Main Editorial Content Container (Matches PDF Pages 4, 5 & 6) */}
      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 py-14 sm:py-20 space-y-14 sm:space-y-16">
        {/* About Us / About Kioskra */}
        <section className="space-y-5">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-electricBlue block mb-2">
              About Kioskra
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111111]">
              About Us
            </h2>
          </div>

          <div className="space-y-4 text-[15px] sm:text-base leading-[1.78] text-[#2b2b2b] max-w-4xl">
            <p>
              Kioskra Exhibitions is a Delhi-based exhibition design and execution company focused on creating distinctive spaces for brands to connect, engage and make a lasting impression. We specialise in 3D exhibition stall design, fabrication and turnkey execution, bringing creative concepts to life through thoughtful planning, quality materials and attention to detail.
            </p>
            <p>
              We believe an exhibition space is more than just a structure. It is an opportunity for a brand to communicate its identity, showcase its products and build meaningful connections with its audience. Our approach combines creative thinking, practical space planning and an understanding of how people interact with a brand in a physical environment.
            </p>
            <p>
              From the initial concept and 3D visualisation to fabrication, installation and final execution, we work to make every stage of the process clear and coordinated. Whether it is a compact exhibition booth, a premium island stall or a large custom-built brand environment, our focus remains on delivering a design that looks distinctive and works effectively on the exhibition floor.
            </p>
            <p>
              Based in Delhi, Kioskra works with clients across India, offering exhibition solutions that balance creativity, functionality and execution requirements.
            </p>
          </div>
        </section>

        <hr className="border-neutral-200" />

        {/* Our Vision & Our Mission (2-column grid matching reference) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#111111]">
              Our Vision
            </h2>
            <p className="text-[15px] leading-[1.75] text-[#3a3a3a]">
              To become a trusted exhibition design and execution company in India, recognised for creative thinking, reliable execution and the ability to transform brand ideas into meaningful physical experiences.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#111111]">
              Our Mission
            </h2>
            <p className="text-[15px] leading-[1.75] text-[#3a3a3a]">
              To create exhibition spaces that bring brands closer to their audiences. We aim to achieve this through thoughtful design, precise planning, quality execution and a commitment to delivering every project with care and professionalism.
            </p>
          </div>
        </section>

        <hr className="border-neutral-200" />

        {/* Our Values (3-column grid matching reference) */}
        <section className="space-y-8">
          <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#111111]">
            Our Values
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {values.map((val) => (
              <div
                key={val.title}
                className="p-6 sm:p-7 rounded-2xl bg-[#f7f7f5] border border-neutral-200/80 space-y-2"
              >
                <h3 className="text-lg font-bold text-[#111111]">{val.title}</h3>
                <p className="text-sm leading-relaxed text-[#444444]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-neutral-200" />

        {/* Our Journey */}
        <section className="space-y-4 max-w-4xl">
          <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#111111]">
            Our Journey
          </h2>
          <p className="text-[15px] leading-[1.78] text-[#3a3a3a]">
            Kioskra was founded with a clear idea: to bring design and execution together under one roof. What began with a passion for 3D design and spatial creativity has developed into a focused exhibition solutions business.
          </p>
          <p className="text-[15px] leading-[1.78] text-[#3a3a3a]">
            With a design-led approach and a growing network of fabrication and execution partners, we work to turn concepts into real exhibition environments. Each project gives us an opportunity to understand a brand better, solve new design challenges and improve the way we deliver. Our journey is built around continuous learning, strong professional relationships and the ambition to create better exhibition experiences with every project.
          </p>
        </section>

        {/* Our Approach */}
        <section className="space-y-3 max-w-4xl">
          <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#111111]">
            Our Approach
          </h2>
          <p className="text-[15px] leading-[1.78] text-[#3a3a3a]">
            Every project starts with understanding the brand, its objectives and the space available. We then develop a design that considers appearance, visitor movement, product visibility, functionality and practical execution.
          </p>
        </section>

        <hr className="border-neutral-200" />

        {/* Our Capabilities Strip (Matches reference) */}
        <section className="space-y-4">
          <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#111111]">
            Our Capabilities
          </h2>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm sm:text-[15px] font-medium text-[#2b2b2b]">
            {capabilities.map((cap, idx) => (
              <React.Fragment key={cap}>
                <span>{cap}</span>
                {idx < capabilities.length - 1 && (
                  <span className="text-neutral-300 select-none" aria-hidden="true">
                    |
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </section>
      </div>

      {/* Metrics / Key Stats Band */}
      <section className="py-12 sm:py-14 bg-[#f5f4f1] border-y border-neutral-200/80">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-1.5">
              <div className="text-3xl sm:text-4xl font-extrabold font-sans text-brand-electricBlue">
                {stat.value}
              </div>
              <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-neutral-600">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Let's Create Something Exceptional CTA (Exact copy from PDF Page 6) */}
      <section className="py-16 sm:py-20 bg-[#111111] text-white">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Let&apos;s Create Something Exceptional
          </h2>
          <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-2xl mx-auto">
            We welcome opportunities to collaborate with brands, businesses and organisations looking for thoughtful exhibition design and dependable execution.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand-electricBlue hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-widest transition-all shadow-lg shadow-blue-600/25 group"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
          <p className="pt-4 text-xs sm:text-sm font-semibold tracking-wide text-white/60">
            Kioskra Exhibitions — Design. Build. Bring Brands to Life.
          </p>
        </div>
      </section>
    </div>
  );
}
