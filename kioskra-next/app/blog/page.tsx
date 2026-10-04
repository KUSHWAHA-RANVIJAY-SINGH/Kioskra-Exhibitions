import React from "react";
import { Metadata } from "next";
import BlogPageClient from "@/components/BlogPageClient";
import { blogPostsData } from "@/lib/blogData";
import connectDB from "@/lib/db";
import Blog from "@/lib/models/Blog";
import Exhibition from "@/lib/models/Exhibition";
import { DEFAULT_EXHIBITIONS } from "@/lib/defaultExhibitions";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

export const metadata: Metadata = {
  title: "Upcoming Exhibitions in Delhi NCR 2026 | Kioskra Journal",
  description:
    "Verified 2026 exhibition calendar for Delhi NCR: SEMICON India, Medicall, bauma CONEXPO INDIA, Renewable Energy India Expo and International Health & Wellness Expo. Kioskra plans, builds and delivers exhibition stands across India.",
  keywords: [
    "upcoming exhibitions Delhi NCR 2026",
    "Pragati Maidan exhibitions 2026",
    "Yashobhoomi Dwarka exhibitions",
    "India Expo Centre Greater Noida",
    "exhibition stall cost Delhi",
    "exhibitor registration guide",
    "booth design tips",
  ],
};

export default async function BlogListingPage() {
  let posts: any[] = [];
  let exhibitions: any[] = [];

  try {
    await connectDB();

    // 1. Fetch Blog Articles
    let blogs = await Blog.find({}).sort({ createdAt: -1 });
    if (blogs && blogs.length > 0) {
      const parsed = JSON.parse(JSON.stringify(blogs));
      posts = parsed.map((item: any) => {
        let heroImg = item.heroImage && item.heroImage.trim() !== "" ? item.heroImage : "/images/hero_slider_1.webp";
        if (heroImg.endsWith(".png")) {
          heroImg = heroImg.replace(/\.png$/i, ".webp");
        }
        return {
          ...item,
          id: item.id || item._id || item.slug,
          heroImage: heroImg,
        };
      });
    } else {
      try {
        await Blog.insertMany(blogPostsData);
      } catch (seedErr) {
        console.warn("Seeding DB blog posts warning:", seedErr);
      }
      posts = blogPostsData;
    }

    // 2. Fetch Exhibition Events
    let dbEx = await Exhibition.find({}).sort({ createdAt: -1 });
    if (dbEx && dbEx.length > 0) {
      exhibitions = JSON.parse(JSON.stringify(dbEx));
    } else {
      try {
        const seedPayload = DEFAULT_EXHIBITIONS.map((evt) => ({
          title: evt.title,
          slug: evt.slug || evt.id,
          category: evt.category || "General",
          subtitle: evt.subtitle || "",
          dates: evt.dates || "TBD",
          monthYear: evt.monthYear || "2026",
          venue: evt.venue || "Delhi NCR",
          shortVenue: evt.shortVenue || "Delhi",
          description: evt.description || "",
          officialUrl: evt.officialUrl || "https://kioskra.com",
          halls: evt.halls || "",
          logoType: evt.logoType || "mark",
          logoSrc: evt.logoSrc || "",
          logoText: evt.logoText || "",
          badgeBg: evt.badgeBg || "",
          status: "Published",
        }));
        await Exhibition.insertMany(seedPayload);
        let reFetch = await Exhibition.find({}).sort({ createdAt: -1 });
        exhibitions = JSON.parse(JSON.stringify(reFetch));
      } catch (seedErr) {
        console.warn("Seeding DB exhibitions warning:", seedErr);
        exhibitions = DEFAULT_EXHIBITIONS;
      }
    }
  } catch (err) {
    console.error("Failed to load data from DB, using fallback static data:", err);
    posts = blogPostsData;
    exhibitions = DEFAULT_EXHIBITIONS;
  }

  if (!Array.isArray(posts) || posts.length === 0) {
    posts = blogPostsData;
  }
  if (!Array.isArray(exhibitions) || exhibitions.length === 0) {
    exhibitions = DEFAULT_EXHIBITIONS;
  }

  return <BlogPageClient posts={posts} dbExhibitions={exhibitions} />;
}
