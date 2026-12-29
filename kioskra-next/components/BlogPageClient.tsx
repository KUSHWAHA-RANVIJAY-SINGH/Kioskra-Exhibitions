"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  Calendar,
  Clock,
  ArrowUpRight,
  BookOpen,
  Tag,
  User,
  MapPin,
  Building,
  ExternalLink,
  Filter,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Layers,
  PhoneCall,
  Mail,
  ArrowDown
} from "lucide-react";
import { BlogPost, blogPostsData } from "@/lib/blogData";

interface BlogPageClientProps {
  posts: BlogPost[];
  dbExhibitions?: any[];
}

// ── Exhibition Event Interface & Database ─────────────────────────────────────
export interface ExhibitionEvent {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  dates: string;
  monthYear: string;
  venue: string;
  shortVenue: string;
  description: string;
  officialUrl: string;
  halls?: string;
  logoType: "img" | "mark" | "word" | "svg";
  logoSrc?: string;
  logoText?: string;
  badgeBg?: string;
}

const FEATURED_EVENTS: ExhibitionEvent[] = [
  {
    id: "medicall-2026",
    title: "Medicall",
    category: "Healthcare",
    subtitle: "Medical equipment exhibition",
    dates: "02-04",
    monthYear: "OCT 2026",
    venue: "Pragati Maidan, New Delhi",
    shortVenue: "Pragati Maidan",
    description:
      "Medicall brings medical equipment manufacturers, hospital suppliers, distributors and healthcare decision-makers together. A well-planned medical exhibition stall should make product demonstrations easy to understand and create private discussion areas.",
    officialUrl: "https://medicall.in/",
    halls: "Halls 3GF, 4GF, 5GF",
    logoType: "img",
    logoSrc: "/assets/Kioskra Logo/medicall_logo.webp",
    badgeBg: "linear-gradient(145deg, #ffffff 54%, #eef5ff)"
  },
  {
    id: "rei-2026",
    title: "Renewable Energy India Expo",
    category: "Clean energy",
    subtitle: "Asia’s clean energy platform",
    dates: "22-24",
    monthYear: "OCT 2026",
    venue: "India Expo Mart, Greater Noida",
    shortVenue: "India Expo Mart",
    description:
      "Solar, energy storage, green hydrogen, bio-energy and e-mobility brands meet a serious B2B audience here. A clean-energy booth needs strong product communication and technical displays.",
    officialUrl: "https://www.renewableenergyindiaexpo.com/",
    logoType: "mark",
    logoText: "REI",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #eaf8f1)"
  },
  {
    id: "semicon-2026",
    title: "SEMICON India",
    category: "Semiconductors",
    subtitle: "Semiconductor industry exhibition",
    dates: "17-19",
    monthYear: "SEP 2026",
    venue: "Yashobhoomi, Delhi",
    shortVenue: "Yashobhoomi",
    description:
      "SEMICON India connects semiconductor technology, manufacturing, equipment and ecosystem partners. Brands exhibiting at Yashobhoomi can use a custom exhibition stand to explain complex solutions through clear graphics and working demonstrations.",
    officialUrl: "https://www.semiconindia.org/",
    logoType: "img",
    logoSrc: "/assets/Kioskra Logo/images.webp",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #ebfaf6)"
  },
  {
    id: "bauma-2026",
    title: "bauma CONEXPO INDIA",
    category: "Infrastructure",
    subtitle: "Construction machinery & equipment",
    dates: "15-18",
    monthYear: "SEP 2026",
    venue: "India Expo Mart, Greater Noida",
    shortVenue: "India Expo Mart",
    description:
      "bauma CONEXPO INDIA is built around construction machinery, infrastructure and equipment. Large-format exhibition stands for this audience need structural planning, product demonstration zones and durable finishes.",
    officialUrl: "https://bcindia.com/en/",
    logoType: "img",
    logoSrc: "/assets/Kioskra Logo/Bauma .webp",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #fff1df)"
  },
  {
    id: "health-2026",
    title: "International Health & Wellness Expo",
    category: "Wellness",
    subtitle: "Health & wellness exhibition",
    dates: "02-05",
    monthYear: "NOV 2026",
    venue: "Pragati Maidan, New Delhi",
    shortVenue: "Pragati Maidan",
    description:
      "Brings health, wellness, medical and lifestyle brands into one high-visibility environment. Your wellness exhibition booth should feel approachable while giving products and brand stories enough space to be remembered.",
    officialUrl: "https://www.iwhexpo.com/",
    logoType: "img",
    logoSrc: "/assets/Kioskra Logo/logo-1785405540118.webp",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #fff0f2)"
  },
  {
    id: "tech-2026",
    title: "India Mobile Congress",
    category: "Technology",
    subtitle: "Telecom and technology",
    dates: "08-10",
    monthYear: "OCT 2026",
    venue: "Yashobhoomi, Delhi",
    shortVenue: "Yashobhoomi",
    description:
      "A technology exhibition stand should turn complex products into clear, memorable experiences through demonstrations, connected screens and purposeful meeting spaces.",
    officialUrl: "https://www.indiamobilecongress.com/",
    logoType: "img",
    logoSrc: "/assets/Kioskra Logo/India_Mobile_Congress_Company_Logo.webp",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #eef3ff)"
  },
  {
    id: "food-2027",
    title: "Aahar International Food Fair",
    category: "Food",
    subtitle: "Food and hospitality",
    dates: "10-14",
    monthYear: "MAR 2027",
    venue: "Pragati Maidan, New Delhi",
    shortVenue: "Pragati Maidan",
    description:
      "Food and hospitality brands need exhibition spaces that invite sampling, support efficient service and make product stories easy to discover in a busy hall.",
    officialUrl: "https://www.aaharexpo.com/",
    logoType: "mark",
    logoText: "F",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #fff7ea)"
  },
  {
    id: "auto-2027",
    title: "Auto Expo Components",
    category: "Automotive",
    subtitle: "Automotive components",
    dates: "18-21",
    monthYear: "JAN 2027",
    venue: "India Expo Mart, Greater Noida",
    shortVenue: "India Expo Mart",
    description:
      "Automotive exhibitors can use clear zoning, full-scale product displays and robust visitor paths to help technical buyers move from curiosity to conversation.",
    officialUrl: "https://www.acma.in/",
    logoType: "word",
    logoText: "Auto",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #f3f4ff)"
  },
  {
    id: "textile-2027",
    title: "Textile India",
    category: "Textiles",
    subtitle: "Textiles and fashion",
    dates: "12-15",
    monthYear: "JUN 2027",
    venue: "Pragati Maidan, New Delhi",
    shortVenue: "Pragati Maidan",
    description:
      "Textile brands can make materials the hero with tactile sample walls, strong product lighting and a welcoming layout for buyers and distributors.",
    officialUrl: "https://www.textileindia.com/",
    logoType: "mark",
    logoText: "T",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #f3ecff)"
  },
  {
    id: "logistics-2026",
    title: "LogiMAT India",
    category: "Logistics",
    subtitle: "Logistics and supply chain",
    dates: "13-15",
    monthYear: "NOV 2026",
    venue: "India Expo Mart, Greater Noida",
    shortVenue: "India Expo Mart",
    description:
      "Logistics exhibitors benefit from practical demonstration areas, visible technology and a well-planned stand that keeps serious business conversations moving.",
    officialUrl: "https://www.logimat-india.com/",
    logoType: "mark",
    logoText: "L",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #edf4ff)"
  },
  {
    id: "print-2027",
    title: "Media Expo",
    category: "Print",
    subtitle: "Printing and signage",
    dates: "20-22",
    monthYear: "FEB 2027",
    venue: "Bombay Exhibition Centre, Mumbai",
    shortVenue: "Bombay Exhibition Centre",
    description:
      "Print and signage businesses can use bold samples, live production moments and a compact consultation area to demonstrate quality at a glance.",
    officialUrl: "https://www.media-expo.com/",
    logoType: "mark",
    logoText: "P",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #fff0f2)"
  },
  {
    id: "tradefair-2026",
    title: "India International Trade Fair",
    category: "Trade",
    subtitle: "Consumer and trade showcases",
    dates: "14-27",
    monthYear: "NOV 2026",
    venue: "Pragati Maidan, New Delhi",
    shortVenue: "Pragati Maidan",
    description:
      "India International Trade Fair brings large-scale B2B engagement for brands, traders and retail networks. A high-traffic booth here balances product storytelling with lead capture.",
    officialUrl: "https://www.indiatradefair.com/",
    logoType: "word",
    logoText: "ITF",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #edf4ff)"
  },
  {
    id: "bookfair-2027",
    title: "World Book Fair",
    category: "Books",
    subtitle: "Publishing and literary culture",
    dates: "02-10",
    monthYear: "JAN 2027",
    venue: "Pragati Maidan, New Delhi",
    shortVenue: "Pragati Maidan",
    description:
      "For publishing houses and educational brands, the World Book Fair is ideal for discovery-led storytelling, sample displays and immersive brand interactions.",
    officialUrl: "https://www.worldbookfairindia.com/",
    logoType: "mark",
    logoText: "B",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #fff4e8)"
  },
  {
    id: "fashion-2027",
    title: "Delhi International Fashion Expo",
    category: "Fashion",
    subtitle: "Fashion, apparel and lifestyle",
    dates: "18-20",
    monthYear: "MAR 2027",
    venue: "Pragati Maidan, New Delhi",
    shortVenue: "Pragati Maidan",
    description:
      "Fashion and lifestyle brands can use layered visuals, tactile product zones and elegant lounge seating to turn browsing into a memorable experience.",
    officialUrl: "https://www.delhiinternationalfashionexpo.com/",
    logoType: "mark",
    logoText: "F",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #f3ecff)"
  },
  {
    id: "jewellery-2027",
    title: "India International Jewellery Show",
    category: "Luxury",
    subtitle: "Jewellery and accessories",
    dates: "19-22",
    monthYear: "FEB 2027",
    venue: "Pragati Maidan, New Delhi",
    shortVenue: "Pragati Maidan",
    description:
      "Luxury jewellery and accessory brands need premium booth detailing, controlled lighting and intimate customer engagement spaces.",
    officialUrl: "https://www.iijs.in/",
    logoType: "word",
    logoText: "J",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #fff0f2)"
  },
  {
    id: "electronics-2026",
    title: "Electronics For You Expo",
    category: "Electronics",
    subtitle: "Electronics and innovation",
    dates: "06-08",
    monthYear: "DEC 2026",
    venue: "Yashobhoomi, Delhi",
    shortVenue: "Yashobhoomi",
    description:
      "Suits brands with product demos, smart tech showcases and audience education. Clear zoning makes technical offerings easy to understand.",
    officialUrl: "https://www.efyexpo.com/",
    logoType: "mark",
    logoText: "E",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #ebfaf6)"
  },
  {
    id: "packaging-2027",
    title: "India Packaging Expo",
    category: "Packaging",
    subtitle: "Packaging and labeling",
    dates: "17-19",
    monthYear: "MAR 2027",
    venue: "Pragati Maidan, New Delhi",
    shortVenue: "Pragati Maidan",
    description:
      "Packaging and processing brands can turn product detail into a memorable booth story using tactile samples and well-designed consultation zones.",
    officialUrl: "https://www.indiapackagingexpo.com/",
    logoType: "word",
    logoText: "IPE",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #f2f7ff)"
  },
  {
    id: "pharma-2027",
    title: "Pharma Pro & Pack Expo",
    category: "Pharma",
    subtitle: "Pharma and packaging",
    dates: "09-11",
    monthYear: "APR 2027",
    venue: "Pragati Maidan, New Delhi",
    shortVenue: "Pragati Maidan",
    description:
      "Pharma and healthcare supply brands benefit from clean product narratives, controlled visitor flow and demonstration spaces.",
    officialUrl: "https://www.pharmapack.in/",
    logoType: "mark",
    logoText: "Rx",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #edf9f3)"
  },
  {
    id: "smart-2027",
    title: "Smart Cities India Expo",
    category: "Smart Cities",
    subtitle: "Urban innovation and infrastructure",
    dates: "05-07",
    monthYear: "MAY 2027",
    venue: "Yashobhoomi, Delhi",
    shortVenue: "Yashobhoomi",
    description:
      "Smart infrastructure, mobility and sustainability brands benefit from clear storytelling, demonstration-led trade stand design and premium meeting zones.",
    officialUrl: "https://www.smartcitiesindiaexpo.com/",
    logoType: "word",
    logoText: "SMART",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #eef3ff)"
  },
  {
    id: "safety-2026",
    title: "Safety & Security Expo",
    category: "Safety",
    subtitle: "Industrial safety and protection",
    dates: "16-18",
    monthYear: "DEC 2026",
    venue: "Yashobhoomi, Delhi",
    shortVenue: "Yashobhoomi",
    description:
      "Safety and protection brands can showcase compliance readiness, demo equipment and process-driven value through clear product narratives.",
    officialUrl: "https://www.safetysecurityexpo.com/",
    logoType: "mark",
    logoText: "S",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #f4f3ff)"
  },
  {
    id: "pap-2026",
    title: "PAP EXPO 2026",
    category: "Packaging",
    subtitle: "Paper and packaging exhibition",
    dates: "01-03",
    monthYear: "OCT 2026",
    venue: "HITEX Exhibition Center, Hyderabad",
    shortVenue: "HITEX Exhibition Center",
    description:
      "PAP EXPO brings paper, packaging and converting businesses together at Hyderabad's HITEX. A focused stand uses product samples and live demonstrations.",
    officialUrl: "https://hitex.co.in/events/pap-expo-2026-1/index.html",
    logoType: "word",
    logoText: "PAP",
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #f4f6ff)"
  }
];

// Additional spreadsheet calendar events
const SPREADSHEET_EVENTS: ExhibitionEvent[] = [
  { id: "water-week", title: "29th India International Water Week", category: "Water Resources", subtitle: "Water treatment & tech", dates: "22-25", monthYear: "SEP 2026", venue: "Pragati Maidan, New Delhi", shortVenue: "Pragati Maidan", description: "Hall 14GF. Focus on water management, purification technologies and municipal solutions.", officialUrl: "https://indiawaterweek.in", halls: "Hall 14GF", logoType: "mark", logoText: "W" },
  { id: "djgf", title: "Delhi Jewellery & Gem Fair (DJGF)", category: "Luxury", subtitle: "Jewellery & Gemstones", dates: "26-28", monthYear: "SEP 2026", venue: "Pragati Maidan, New Delhi", shortVenue: "Pragati Maidan", description: "Halls 1GF, 1FF, 2GF, 3GF, 4GF. Premier B2B jewellery, gemstone and machinery expo in North India.", officialUrl: "https://www.djgf.in", halls: "Halls 1GF-4GF", logoType: "word", logoText: "DJGF" },
  { id: "traffic-infra", title: "Transport + Traffic InfraTech Expo", category: "Infrastructure", subtitle: "ITS & Smart Mobility", dates: "07-08", monthYear: "OCT 2026", venue: "Pragati Maidan, New Delhi", shortVenue: "Pragati Maidan", description: "Hall 1GF. Traffic management, tolling systems and intelligent transport technologies.", officialUrl: "https://www.traffinfra.sg", halls: "Hall 1GF", logoType: "mark", logoText: "T" },
  { id: "hardware-fair", title: "International Hardware Fair India", category: "Hardware", subtitle: "Tools & Fasteners", dates: "23-25", monthYear: "OCT 2026", venue: "Pragati Maidan, New Delhi", shortVenue: "Pragati Maidan", description: "Halls 2GF, 3GF. International B2B platform for power tools, industrial fasteners and hardware.", officialUrl: "https://hardwarefair-india.com", halls: "Halls 2GF, 3GF", logoType: "word", logoText: "IHF" },
  { id: "birc-2026", title: "Bharat International Rice Conference (BIRC)", category: "Agri Tech", subtitle: "Grain Processing", dates: "23-25", monthYear: "OCT 2026", venue: "Pragati Maidan, New Delhi", shortVenue: "Pragati Maidan", description: "Halls 4GF, 5GF. Global platform for rice milling, grain sorting, packaging and agricultural exports.", officialUrl: "https://apeda.gov.in", halls: "Halls 4GF, 5GF", logoType: "mark", logoText: "R" },
  { id: "ifsec-2026", title: "IFSEC India 2026", category: "Safety", subtitle: "CCTV & Commercial Security", dates: "03-05", monthYear: "DEC 2026", venue: "Pragati Maidan, New Delhi", shortVenue: "Pragati Maidan", description: "Halls 4GF, 5GF. South Asia's largest security expo featuring CCTV, biometric access and surveillance.", officialUrl: "https://ifsecindia.com", halls: "Halls 4GF, 5GF", logoType: "word", logoText: "IFSEC" },
  { id: "tfi-2026", title: "TFI - Textile Fairs India 2026", category: "Textiles", subtitle: "Fabrics & Yarns", dates: "09-11", monthYear: "DEC 2026", venue: "Pragati Maidan, New Delhi", shortVenue: "Pragati Maidan", description: "Halls 2GF, 3GF, 4GF. Comprehensive textile sourcing expo covering yarns, apparel fabrics and trims.", officialUrl: "https://textilefairsindia.com", halls: "Halls 2GF-4GF", logoType: "mark", logoText: "TFI" },
  { id: "automation-expo", title: "Automation Expo North 2026", category: "Electronics", subtitle: "Robotics & IIoT", dates: "09-11", monthYear: "DEC 2026", venue: "Pragati Maidan, New Delhi", shortVenue: "Pragati Maidan", description: "Hall 5G. Industrial robotics, PLC automation, sensors and Industry 4.0 digital solutions.", officialUrl: "https://automationindiaexpo.com", halls: "Hall 5G", logoType: "word", logoText: "AUTO" },
  { id: "acetech-2026", title: "Acetech 2026 (Delhi)", category: "Infrastructure", subtitle: "Architecture & Interiors", dates: "17-20", monthYear: "DEC 2026", venue: "Pragati Maidan, New Delhi", shortVenue: "Pragati Maidan", description: "Halls 1GF to 6. Asia's leading trade fair on building materials, architecture, innovation and interior design.", officialUrl: "https://etacetech.com", halls: "Halls 1-6", logoType: "word", logoText: "ACE" },
  { id: "ev-expo-2026", title: "EV EXPO 2026", category: "Clean energy", subtitle: "Electric Vehicles & Charging", dates: "23-25", monthYear: "DEC 2026", venue: "Pragati Maidan, New Delhi", shortVenue: "Pragati Maidan", description: "Halls 3GF, 4GF, 5GF. Dedicated showcase of electric 2/3/4 wheelers, battery swapping and fast chargers.", officialUrl: "https://evexpo.in", halls: "Halls 3GF-5GF", logoType: "mark", logoText: "EV" }
];

const ALL_EXHIBITIONS = [...FEATURED_EVENTS, ...SPREADSHEET_EVENTS];

const VENUES_LIST = [
  {
    name: "Yashobhoomi",
    target: "Yashobhoomi",
    subtitle: "IICC Dwarka, New Delhi",
    image: "/assets/Venues/yashobhumi.webp",
    badge: "Asia's Largest Venue",
    events: ["SEMICON India", "India Mobile Congress", "EFY Expo", "Safety & Security Expo"]
  },
  {
    name: "India Expo Mart",
    target: "India Expo Mart",
    subtitle: "Greater Noida, Uttar Pradesh",
    image: "/assets/Venues/India expo mart.webp",
    badge: "B2B Trade Hub",
    events: ["Renewable Energy India Expo", "bauma CONEXPO", "LogiMAT India", "Auto Components India"]
  },
  {
    name: "Bharat Mandapam",
    target: "Pragati Maidan",
    subtitle: "Pragati Maidan, New Delhi",
    image: "/assets/Venues/pragati maidan.webp",
    badge: "Flagship Venue",
    events: ["Medicall Expo", "IITF Trade Fair", "World Book Fair", "IIJS Jewellery Show"]
  },
  {
    name: "HITEX Center",
    target: "HITEX Exhibition Center",
    subtitle: "Hyderabad, Telangana",
    image: "/assets/Venues/Hitex.webp",
    badge: "South India Hub",
    events: ["PAP EXPO 2026", "WAREMAT Expo", "HITEX Trade Shows"]
  },
  {
    name: "Bombay Centre",
    target: "Bombay Exhibition Centre",
    subtitle: "NESCO Mumbai, Maharashtra",
    image: "/assets/Venues/bombay-exhibition-centre.webp",
    badge: "Financial Capital Venue",
    events: ["Media Expo", "Tech & Signage Conventions"]
  }
];

const CATEGORIES = [
  "All",
  "Healthcare",
  "Clean energy",
  "Semiconductors",
  "Infrastructure",
  "Wellness",
  "Technology",
  "Food",
  "Automotive",
  "Textiles",
  "Logistics",
  "Print",
  "Trade",
  "Books",
  "Fashion",
  "Luxury",
  "Electronics",
  "Packaging",
  "Pharma",
  "Smart Cities",
  "Safety"
];

const CATEGORY_COLORS: Record<string, string> = {
  Healthcare: "#2e66ff",
  "Clean energy": "#059669",
  Semiconductors: "#7c3aed",
  Infrastructure: "#d97706",
  Wellness: "#ec4899",
  Technology: "#2563eb",
  Food: "#ea580c",
  Automotive: "#4f46e5",
  Textiles: "#9333ea",
  Logistics: "#0891b2",
  Print: "#e11d48",
  Trade: "#2563eb",
  Books: "#d97706",
  Fashion: "#c026d3",
  Luxury: "#b45309",
  Electronics: "#0d9488",
  Packaging: "#1d4ed8",
  Pharma: "#059669",
  "Smart Cities": "#2563eb",
  Safety: "#6d28d9"
};

export default function BlogPageClient({ posts, dbExhibitions }: BlogPageClientProps) {
  const [activeTab, setActiveTab] = useState<"calendar" | "articles">("calendar");
  const [selectedVenue, setSelectedVenue] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  // Map incoming dynamic posts from DB / Props
  const safePosts = useMemo(
    () =>
      (Array.isArray(posts) && posts.length > 0 ? posts : blogPostsData).map((p, idx) => {
        let rawImg = p?.heroImage && p.heroImage.trim() !== "" ? p.heroImage : "/images/hero_slider_1.webp";
        if (rawImg.endsWith(".png")) {
          rawImg = rawImg.replace(/\.png$/i, ".webp");
        }
        return {
          id: p?.id || (p as any)?._id || p?.slug || `post-${idx}`,
          slug: p?.slug || `post-${idx}`,
          title: p?.title || "Exhibition Guide",
          category: p?.category || "Exhibitor Guides",
          publishDate: p?.publishDate || "September 2026",
          readTime: p?.readTime || "5 min read",
          author: p?.author || "Kioskra Team",
          heroImage: rawImg,
          excerpt: p?.excerpt || "",
        };
      }),
    [posts]
  );

  // Map incoming dynamic exhibitions from DB
  const safeExhibitions = useMemo(() => {
    if (Array.isArray(dbExhibitions) && dbExhibitions.length > 0) {
      return dbExhibitions.map((evt: any, idx: number) => ({
        id: evt._id || evt.id || `evt-${idx}`,
        title: evt.title || "Exhibition",
        category: evt.category || "General",
        subtitle: evt.subtitle || "",
        dates: evt.dates || "TBD",
        monthYear: evt.monthYear || "2026",
        venue: evt.venue || "Delhi NCR",
        shortVenue: evt.shortVenue || evt.venue || "Delhi",
        description: evt.description || "",
        officialUrl: evt.officialUrl || "https://kioskra.com",
        halls: evt.halls || "",
        logoType: (evt.logoType as any) || "mark",
        logoSrc: evt.logoSrc || "",
        logoText: evt.logoText || (evt.title ? evt.title.charAt(0) : "E"),
        badgeBg: evt.badgeBg || "",
      }));
    }
    return ALL_EXHIBITIONS;
  }, [dbExhibitions]);

  // Filtered tradeshows
  const filteredEvents = useMemo(() => {
    return safeExhibitions.filter((evt) => {
      const matchVenue =
        selectedVenue === "all" ||
        evt.venue.toLowerCase().includes(selectedVenue.toLowerCase()) ||
        evt.shortVenue.toLowerCase().includes(selectedVenue.toLowerCase());

      const matchCategory =
        selectedCategory === "All" || evt.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        evt.title.toLowerCase().includes(q) ||
        evt.description.toLowerCase().includes(q) ||
        evt.venue.toLowerCase().includes(q) ||
        evt.category.toLowerCase().includes(q) ||
        evt.subtitle.toLowerCase().includes(q);

      return matchVenue && matchCategory && matchSearch;
    });
  }, [safeExhibitions, selectedVenue, selectedCategory, searchQuery]);

  // Handle Venue Logo Click
  const handleVenueClick = (targetVenue: string) => {
    setSelectedVenue(targetVenue);
    setActiveTab("calendar");
    const el = document.getElementById("events-grid-anchor");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen" style={{ background: "#f5f2ee", color: "#101112", fontFamily: "'DM Sans', system-ui, sans-serif" }}>

      {/* ── PAGE HERO ───────────────────────────────────────────────────────── */}
      <section
        style={{
          background: "linear-gradient(135deg, #0b0d10 0%, #111827 60%, #0f172a 100%)",
          position: "relative",
          overflow: "hidden",
          paddingTop: 110,
          paddingBottom: 90,
          color: "#fff",
        }}
      >
        {/* Ambient Grid overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "radial-gradient(rgba(46,102,255,0.3) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            opacity: 0.15,
            pointerEvents: "none",
          }}
        />

        {/* Electric Blue Glow */}
        <div
          style={{
            position: "absolute",
            top: -100,
            left: "35%",
            width: 600,
            height: 350,
            background: "rgba(46,102,255,0.22)",
            borderRadius: "50%",
            filter: "blur(110px)",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 1320, margin: "0 auto", padding: "0 6vw" }}>
          
          {/* Eyebrow badge */}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                color: "#2e66ff",
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                background: "rgba(46,102,255,0.14)",
                padding: "6px 16px",
                borderRadius: 999,
                border: "1px solid rgba(46,102,255,0.3)",
              }}
            >
              <BookOpen style={{ width: 13, height: 13 }} />
              KIOSKRA JOURNAL • DELHI NCR
            </span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>• 2026-2027 Calendar</span>
          </div>

          {/* Title */}
          <h1
            style={{
              fontFamily: "'Space Grotesk', Georgia, serif",
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 0.93,
              fontSize: "clamp(54px, 7.5vw, 110px)",
              marginBottom: 24,
              color: "#ffffff",
              maxWidth: 850,
            }}
          >
            Build for the<br />
            <em style={{ fontFamily: "Georgia, serif", fontStyle: "italic", color: "#2e66ff", fontWeight: 400 }}>
              next big
            </em>{" "}
            exhibition.
          </h1>

          {/* Subtitle */}
          <p style={{ maxWidth: 660, color: "#c9c9c9", fontSize: "clamp(16px, 1.8vw, 19px)", lineHeight: 1.7, marginBottom: 36 }}>
            A working calendar of upcoming exhibitions at Bharat Mandapam (Pragati Maidan), Yashobhoomi, India Expo Mart and top Indian venues — with practical guidance for brands planning high-performing stands.
          </p>

          {/* Journal Byline with Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 40, color: "#aeb0b3", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            <span>Kioskra Journal by</span>
            <div style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,0.06)", padding: "6px 14px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.1)" }}>
              <Image src="/assets/Kioskra Logo/Kioskra Exhibition Logo With Only K.webp" alt="K" width={22} height={22} style={{ objectFit: "contain" }} />
              <Image src="/assets/Kioskra Logo/Name White.webp" alt="Kioskra Exhibitions" width={110} height={16} style={{ objectFit: "contain" }} />
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 20 }}>
            <a
              href="#events-grid-anchor"
              onClick={() => setActiveTab("calendar")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                padding: "16px 28px",
                background: "#2e66ff",
                borderRadius: 999,
                color: "#fff",
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                textDecoration: "none",
                boxShadow: "0 10px 30px rgba(46,102,255,0.4)",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#174ee5")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#2e66ff")}
            >
              Explore upcoming shows <ArrowDown style={{ width: 15, height: 15 }} />
            </a>

            <a
              href="mailto:kioskraexhibitions@gmail.com?subject=Exhibition%20Stand%20Requirement"
              style={{
                color: "#fff",
                borderBottom: "1px solid rgba(255,255,255,0.5)",
                paddingBottom: 4,
                fontSize: 14,
                fontWeight: 700,
                textDecoration: "none",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#2e66ff")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.5)")}
            >
              Plan your stand ↗
            </a>
          </div>

          {/* Stamp Badge */}
          <div
            style={{
              position: "absolute",
              right: "6%",
              bottom: 50,
              width: 150,
              height: 150,
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: "50%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              transform: "rotate(-10deg)",
              color: "#8f9297",
              background: "rgba(255,255,255,0.02)",
              backdropFilter: "blur(4px)",
            }}
          >
            <span style={{ fontSize: 40, fontFamily: "Georgia, serif", color: "#2e66ff", lineHeight: 0.9 }}>2026</span>
            <b style={{ fontSize: 9, letterSpacing: "0.14em", color: "#d1d5db", marginTop: 4 }}>EXHIBITION<br />CALENDAR</b>
          </div>
        </div>
      </section>

      {/* ── VENUE LOGO STRIP ─────────────────────────────────────────────────── */}
      <section style={{ maxWidth: 1320, margin: "0 auto", padding: "40px 6vw 20px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <p style={{ margin: 0, fontSize: 11, fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase", color: "#74716c" }}>
            BROWSE SHOWS BY VENUE
          </p>
          {selectedVenue !== "all" && (
            <button
              onClick={() => setSelectedVenue("all")}
              style={{ fontSize: 12, fontWeight: 700, color: "#2e66ff", background: "none", border: "none", cursor: "pointer" }}
            >
              View all venues ↺
            </button>
          )}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 16,
          }}
        >
          {VENUES_LIST.map((venue) => {
            const isActive = selectedVenue.toLowerCase() === venue.target.toLowerCase();
            return (
              <button
                key={venue.name}
                type="button"
                onClick={() => handleVenueClick(venue.target)}
                style={{
                  position: "relative",
                  minHeight: 110,
                  padding: 18,
                  overflow: "hidden",
                  borderRadius: 16,
                  border: isActive ? "2px solid #2e66ff" : "1px solid rgba(16,17,18,0.1)",
                  background: "#111",
                  color: "#fff",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  textAlign: "left",
                  cursor: "pointer",
                  boxShadow: isActive ? "0 12px 30px rgba(46,102,255,0.3)" : "0 8px 24px rgba(0,0,0,0.06)",
                  transform: isActive ? "translateY(-3px)" : "none",
                  transition: "all 0.25s",
                }}
              >
                {/* Background venue photo */}
                <Image
                  src={venue.image}
                  alt={venue.name}
                  fill
                  sizes="220px"
                  style={{ objectFit: "cover", opacity: isActive ? 0.65 : 0.4, transition: "opacity 0.3s, transform 0.3s" }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,9,10,0.85) 0%, rgba(8,9,10,0.2) 100%)" }} />

                <span
                  style={{
                    position: "relative",
                    zIndex: 2,
                    fontSize: 9,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: isActive ? "#60a5fa" : "#9ca3af",
                    marginBottom: 4,
                  }}
                >
                  {venue.badge}
                </span>

                <span style={{ position: "relative", zIndex: 2, fontSize: 14, fontWeight: 800, letterSpacing: "-0.02em" }}>
                  {venue.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ── CONTROLS TOOLBAR & TAB TOGGLE ───────────────────────────────────── */}
      <div
        id="events-grid-anchor"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          background: "rgba(245,242,238,0.95)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(0,0,0,0.08)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
          padding: "16px 0",
        }}
      >
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 6vw" }}>
          
          {/* Top row: Tab Switcher & Search */}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, marginBottom: 14 }}>
            
            {/* View Mode Tabs */}
            <div style={{ display: "flex", background: "rgba(0,0,0,0.06)", padding: 4, borderRadius: 999 }}>
              <button
                onClick={() => setActiveTab("calendar")}
                style={{
                  padding: "8px 20px",
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  border: "none",
                  cursor: "pointer",
                  background: activeTab === "calendar" ? "#2e66ff" : "transparent",
                  color: activeTab === "calendar" ? "#fff" : "#4b5563",
                  boxShadow: activeTab === "calendar" ? "0 4px 14px rgba(46,102,255,0.3)" : "none",
                  transition: "all 0.2s",
                }}
              >
                🗓 Exhibition Calendar ({filteredEvents.length})
              </button>
              <button
                onClick={() => setActiveTab("articles")}
                style={{
                  padding: "8px 20px",
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  border: "none",
                  cursor: "pointer",
                  background: activeTab === "articles" ? "#2e66ff" : "transparent",
                  color: activeTab === "articles" ? "#fff" : "#4b5563",
                  boxShadow: activeTab === "articles" ? "0 4px 14px rgba(46,102,255,0.3)" : "none",
                  transition: "all 0.2s",
                }}
              >
                📰 Journal Articles ({safePosts.length})
              </button>
            </div>

            {/* Search Input */}
            <div style={{ position: "relative", minWidth: 280, flex: "0 1 340px" }}>
              <Search style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", width: 16, height: 16, color: "#9ca3af" }} />
              <input
                type="text"
                placeholder={activeTab === "calendar" ? "Search show, venue or industry..." : "Search articles..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: "100%",
                  paddingLeft: 42,
                  paddingRight: 16,
                  paddingTop: 10,
                  paddingBottom: 10,
                  background: "#fff",
                  border: "1px solid rgba(0,0,0,0.12)",
                  borderRadius: 999,
                  font: "600 13px 'DM Sans', sans-serif",
                  color: "#101112",
                  outline: "none",
                }}
              />
            </div>
          </div>

          {/* Category Filter Pills (Calendar mode) */}
          {activeTab === "calendar" && (
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
              <span style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", color: "#9ca3af", marginRight: 4 }}>
                Filter:
              </span>
              {CATEGORIES.slice(0, 12).map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    style={{
                      padding: "5px 14px",
                      borderRadius: 999,
                      fontSize: 11,
                      fontWeight: 700,
                      border: "none",
                      cursor: "pointer",
                      background: isSelected ? "#101112" : "rgba(0,0,0,0.06)",
                      color: isSelected ? "#fff" : "#4b5563",
                      transition: "all 0.2s",
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* ── MAIN CONTENT AREA ────────────────────────────────────────────────── */}
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "48px 6vw 100px" }}>

        {/* ── CALENDAR TAB CONTENT ────────────────────────────────────────────── */}
        {activeTab === "calendar" && (
          <>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 36 }}>
              <div>
                <p style={{ margin: "0 0 6px", color: "#2e66ff", fontSize: 11, fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase" }}>
                  UPCOMING EXHIBITIONS & TRADE FAIRS
                </p>
                <h2 style={{ margin: 0, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", letterSpacing: "-0.03em" }}>
                  Where your next <em style={{ fontFamily: "Georgia, serif", fontStyle: "italic", color: "#2e66ff" }}>brand moment</em> happens.
                </h2>
              </div>
              <p style={{ margin: 0, fontSize: 13, color: "#74716c", maxWidth: 360, textAlign: "right" }}>
                Hover or tap any card to view detailed event dates, venue location, hall info and official website links.
              </p>
            </div>

            {filteredEvents.length === 0 ? (
              <div style={{ textAlign: "center", padding: "80px 0", background: "#fff", borderRadius: 24, border: "1px solid rgba(0,0,0,0.08)" }}>
                <Calendar style={{ width: 48, height: 48, margin: "0 auto 16px", color: "#cbd5e1" }} />
                <h3 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 8px" }}>No exhibitions found</h3>
                <p style={{ fontSize: 14, color: "#64748b", marginBottom: 24 }}>Try changing your venue filter or search keywords.</p>
                <button
                  onClick={() => { setSelectedVenue("all"); setSelectedCategory("All"); setSearchQuery(""); }}
                  style={{ padding: "10px 24px", background: "#2e66ff", color: "#fff", border: "none", borderRadius: 999, fontWeight: 700, cursor: "pointer" }}
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                  gap: 24,
                }}
              >
                {filteredEvents.map((evt) => (
                  <EventCard
                    key={evt.id}
                    evt={evt}
                    isHovered={hoveredCardId === evt.id}
                    onHover={(h) => setHoveredCardId(h ? evt.id : null)}
                  />
                ))}
              </div>
            )}

            {/* Venue Guide Section */}
            <section style={{ marginTop: 80, paddingTop: 60, borderTop: "1px solid rgba(0,0,0,0.1)" }}>
              <div style={{ marginBottom: 32 }}>
                <p style={{ margin: "0 0 6px", color: "#2e66ff", fontSize: 11, fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase" }}>
                  VENUE GUIDE
                </p>
                <h2 style={{ margin: 0, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", letterSpacing: "-0.03em" }}>
                  Where the <em style={{ fontFamily: "Georgia, serif", fontStyle: "italic", color: "#2e66ff" }}>key events</em> take place.
                </h2>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
                {VENUES_LIST.map((v) => (
                  <div
                    key={v.name}
                    style={{
                      padding: 24,
                      borderRadius: 20,
                      background: "#fff",
                      border: "1px solid rgba(0,0,0,0.08)",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.04)",
                    }}
                  >
                    <span style={{ display: "inline-block", padding: "4px 10px", background: "rgba(46,102,255,0.1)", color: "#2e66ff", fontSize: 10, fontWeight: 800, borderRadius: 999, textTransform: "uppercase", marginBottom: 12 }}>
                      {v.badge}
                    </span>
                    <h3 style={{ margin: "0 0 4px", fontSize: 22, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>{v.name}</h3>
                    <p style={{ margin: "0 0 16px", fontSize: 12, color: "#6b7280" }}>{v.subtitle}</p>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "#374151", display: "flex", flexDirection: "column", gap: 6 }}>
                      {v.events.map((e) => (
                        <li key={e}>{e}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* ── ARTICLES TAB CONTENT ────────────────────────────────────────────── */}
        {activeTab === "articles" && (
          <>
            <div style={{ marginBottom: 36 }}>
              <p style={{ margin: "0 0 6px", color: "#2e66ff", fontSize: 11, fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase" }}>
                EXHIBITOR JOURNAL & KNOWLEDGE BASE
              </p>
              <h2 style={{ margin: 0, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", letterSpacing: "-0.03em" }}>
                In-depth <em style={{ fontFamily: "Georgia, serif", fontStyle: "italic", color: "#2e66ff" }}>guides & breakdowns.</em>
              </h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                gap: 28,
              }}
            >
              {safePosts.map((post) => (
                <JournalArticleCard key={post.id} post={post} />
              ))}
            </div>
          </>
        )}

        {/* ── EXHIBITION STAND PLANNING GUIDE (SEO SECTION) ─────────────────── */}
        <section
          style={{
            marginTop: 90,
            padding: "60px 6vw",
            background: "#ebe7e0",
            borderRadius: 32,
            border: "1px solid rgba(0,0,0,0.08)",
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 48 }}>
            <div>
              <p style={{ margin: "0 0 12px", color: "#2e66ff", fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", textTransform: "uppercase" }}>
                EXHIBITION STAND PLANNING GUIDE
              </p>
              <h2
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(32px, 4vw, 54px)",
                  letterSpacing: "-0.04em",
                  lineHeight: 1.05,
                  margin: 0,
                }}
              >
                How to prepare for your next exhibition in Delhi NCR.
              </h2>
            </div>

            <div style={{ fontSize: 16, lineHeight: 1.8, color: "#4f4d49", display: "flex", flexDirection: "column", gap: 24 }}>
              <p>
                Exhibitions are valuable opportunities to meet decision-makers, introduce products and build trust in a short period of time. The right exhibition stall does more than display a logo. It gives your sales team a practical environment to start conversations and move visitors towards a meaningful next step.
              </p>

              <div>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: "#101112", margin: "0 0 8px", fontFamily: "'Space Grotesk', sans-serif" }}>
                  1. Start with a clear exhibition objective
                </h3>
                <p>
                  Every successful booth begins with a measurable purpose. Defining that priority helps an exhibition stand designer decide how much space should be given to product displays, meeting rooms, hospitality and graphics.
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: "#101112", margin: "0 0 8px", fontFamily: "'Space Grotesk', sans-serif" }}>
                  2. Design for the way visitors move
                </h3>
                <p>
                  Good stall design is easy to enter and easy to understand. Visitors should be able to identify your brand from the aisle and move naturally towards key interaction zones.
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: "#101112", margin: "0 0 8px", fontFamily: "'Space Grotesk', sans-serif" }}>
                  3. Plan fabrication, approvals & execution early
                </h3>
                <p>
                  A polished stand depends on accurate drawings, material selection, venue approvals and tight logistics. Working with a turnkey partner ensures seamless delivery on-site.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── EXECUTION PROCESS (BEFORE / DURING / AFTER) ─────────────────────── */}
        <section style={{ marginTop: 80, padding: "40px 0" }}>
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 48px" }}>
            <p style={{ color: "#2e66ff", fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 12 }}>
              FROM BRIEF TO BREAKDOWN
            </p>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 4vw, 48px)", letterSpacing: "-0.03em", margin: 0 }}>
              Your stand should keep working <em style={{ fontFamily: "Georgia, serif", fontStyle: "italic", color: "#2e66ff" }}>after the doors open.</em>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {[
              { num: "01", title: "Before the exhibition", desc: "Briefing, visitor-flow planning, 3D design renders, graphics, material selection, approvals and production scheduling." },
              { num: "02", title: "During the exhibition", desc: "Turnkey fabrication, transport, installation, electrical & AV coordination, branding, on-site supervision and final quality checks." },
              { num: "03", title: "After the exhibition", desc: "Hassle-free dismantling, safe packing, material recovery, venue handover and clear project close-out." }
            ].map((step) => (
              <div key={step.num} style={{ padding: 32, background: "#fff", borderRadius: 24, border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 10px 30px rgba(0,0,0,0.04)" }}>
                <span style={{ fontSize: 14, fontWeight: 800, color: "#2e66ff", letterSpacing: "0.1em", display: "block", marginBottom: 12 }}>{step.num}</span>
                <h3 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 12px", fontFamily: "'Space Grotesk', sans-serif" }}>{step.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: "#6b7280", lineHeight: 1.65 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* ── CLOSING CTA BANNER ──────────────────────────────────────────────── */}
      <section
        style={{
          background: "linear-gradient(135deg, #0b0d10 0%, #1a1f2e 100%)",
          padding: "90px 6vw",
          textAlign: "center",
          color: "#fff",
        }}
      >
        <p style={{ color: "#2e66ff", fontSize: 11, fontWeight: 800, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16 }}>
          NEXT SHOW. BETTER PREPARED.
        </p>
        <h2
          style={{
            fontFamily: "'Space Grotesk', Georgia, serif",
            fontWeight: 700,
            fontSize: "clamp(42px, 6vw, 84px)",
            letterSpacing: "-0.04em",
            lineHeight: 0.95,
            marginBottom: 32,
            color: "#fff",
          }}
        >
          Make the floor <br />
          <em style={{ fontFamily: "Georgia, serif", fontStyle: "italic", color: "#2e66ff", fontWeight: 400 }}>
            remember you.
          </em>
        </h2>
        <a
          href="mailto:kioskraexhibitions@gmail.com?subject=Exhibition%20Stand%20Consultation"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "16px 36px",
            background: "#2e66ff",
            borderRadius: 999,
            color: "#fff",
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            textDecoration: "none",
            boxShadow: "0 12px 36px rgba(46,102,255,0.4)",
            transition: "all 0.25s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#174ee5")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#2e66ff")}
        >
          Request a stand consultation <span>→</span>
        </a>
      </section>

    </div>
  );
}

// ── Event Card Component (Dual State: Default Logo vs Hover Info) ──────────────
function EventCard({
  evt,
  isHovered,
  onHover
}: {
  evt: ExhibitionEvent;
  isHovered: boolean;
  onHover: (hovered: boolean) => void;
}) {
  const catColor = CATEGORY_COLORS[evt.category] || "#2e66ff";

  return (
    <article
      tabIndex={0}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onFocus={() => onHover(true)}
      onBlur={() => onHover(false)}
      style={{
        position: "relative",
        minHeight: 360,
        padding: 28,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRadius: 22,
        background: evt.badgeBg || "#ffffff",
        border: "1px solid rgba(16,17,18,0.08)",
        boxShadow: isHovered ? "0 20px 45px rgba(16,17,18,0.12)" : "0 8px 24px rgba(16,17,18,0.05)",
        transform: isHovered ? "translateY(-6px)" : "none",
        transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s",
        overflow: "hidden",
        outline: "none",
        cursor: "pointer",
      }}
    >
      {/* Brand logo / mark (Center stage when not hovered, recedes on hover) */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 12,
          flex: 1,
          opacity: isHovered ? 0.12 : 1,
          transform: isHovered ? "scale(0.92)" : "scale(1)",
          transition: "opacity 0.3s, transform 0.3s",
        }}
      >
        {evt.logoType === "img" && evt.logoSrc && (
          <Image
            src={evt.logoSrc}
            alt={evt.title}
            width={180}
            height={70}
            style={{ objectFit: "contain", maxHeight: 75 }}
          />
        )}

        {evt.logoType === "mark" && (
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: catColor,
              color: "#fff",
              display: "grid",
              placeItems: "center",
              font: "800 24px Georgia, serif",
              boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
            }}
          >
            {evt.logoText || evt.title.charAt(0)}
          </div>
        )}

        {evt.logoType === "word" && (
          <div
            style={{
              padding: "6px 16px",
              borderRadius: 8,
              background: "#101112",
              color: "#fff",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: 18,
              letterSpacing: "0.08em",
            }}
          >
            {evt.logoText || evt.title}
          </div>
        )}

        <div>
          <strong style={{ display: "block", fontSize: 24, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, color: "#101112" }}>
            {evt.title}
          </strong>
          <span style={{ fontSize: 12, color: "#6b7280" }}>{evt.subtitle}</span>
        </div>
      </div>

      {/* Hover reveal content (Date, Venue, Description, Website link) */}
      <div
        style={{
          position: "absolute",
          inset: 28,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          opacity: isHovered ? 1 : 0,
          transform: isHovered ? "translateY(0)" : "translateY(14px)",
          pointerEvents: isHovered ? "auto" : "none",
          transition: "opacity 0.3s 0.05s, transform 0.3s 0.05s",
          zIndex: 2,
        }}
      >
        <div>
          {/* Date */}
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 4 }}>
            <b style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 44, fontWeight: 700, lineHeight: 0.9, color: "#101112" }}>
              {evt.dates}
            </b>
            <span style={{ color: catColor, fontSize: 11, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase" }}>
              {evt.monthYear}
            </span>
          </div>

          {/* Venue */}
          <p style={{ margin: "0 0 12px", fontSize: 12, fontWeight: 800, color: "#374151", display: "flex", alignItems: "center", gap: 5 }}>
            <MapPin style={{ width: 13, height: 13, color: catColor }} />
            {evt.venue}
          </p>

          {/* Description */}
          <p style={{ margin: 0, fontSize: 13, color: "#4b5563", lineHeight: 1.6, display: "-webkit-box", WebkitLineClamp: 4, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            {evt.description}
          </p>
        </div>

        {/* Footer link */}
        <div style={{ paddingTop: 14, borderTop: "1px solid rgba(0,0,0,0.1)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <a
            href={evt.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            style={{
              color: catColor,
              fontWeight: 800,
              fontSize: 12,
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            Official website <ArrowUpRight style={{ width: 14, height: 14 }} />
          </a>
          <span style={{ fontSize: 10, fontWeight: 800, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.1em" }}>
            {evt.category}
          </span>
        </div>
      </div>
    </article>
  );
}

// ── Journal Article Card Component ─────────────────────────────────────────────
function JournalArticleCard({ post }: { post: any }) {
  const [imgError, setImgError] = useState(false);
  const catColor = CATEGORY_COLORS[post.category] || "#2e66ff";
  const imageSrc = imgError || !post.heroImage ? "/images/hero_slider_2.webp" : post.heroImage;

  return (
    <article
      style={{
        display: "flex",
        flexDirection: "column",
        background: "#fff",
        borderRadius: 20,
        border: "1px solid rgba(0,0,0,0.06)",
        overflow: "hidden",
        boxShadow: "0 4px 18px rgba(0,0,0,0.04)",
        transition: "all 0.3s",
      }}
    >
      <Link href={`/blog/${post.slug}`} style={{ display: "flex", flexDirection: "column", flex: 1, textDecoration: "none", color: "inherit" }}>
        {/* Cover image */}
        <div style={{ position: "relative", height: 210, background: "#1f2937", overflow: "hidden", flexShrink: 0 }}>
          <Image
            src={imageSrc}
            alt={post.title}
            fill
            sizes="350px"
            style={{ objectFit: "cover" }}
            onError={() => setImgError(true)}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 50%)" }} />

          {/* Category badge */}
          <span
            style={{
              position: "absolute",
              top: 14,
              left: 14,
              padding: "5px 12px",
              background: catColor,
              color: "#fff",
              fontSize: 9,
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              borderRadius: 999,
            }}
          >
            {post.category}
          </span>

          <span
            style={{
              position: "absolute",
              bottom: 14,
              right: 14,
              padding: "4px 10px",
              background: "rgba(0,0,0,0.65)",
              backdropFilter: "blur(8px)",
              color: "#fff",
              fontSize: 10,
              fontWeight: 700,
              borderRadius: 999,
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            <Clock style={{ width: 10, height: 10 }} />
            {post.readTime}
          </span>
        </div>

        {/* Card Body */}
        <div style={{ padding: "20px 22px 18px", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "#9ca3af" }}>
            <Calendar style={{ width: 12, height: 12, color: catColor }} />
            <span>{post.publishDate}</span>
            <span>•</span>
            <User style={{ width: 12, height: 12 }} />
            <span>{post.author}</span>
          </div>

          <h3
            style={{
              margin: 0,
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: 17,
              lineHeight: 1.3,
              letterSpacing: "-0.02em",
              color: "#101112",
            }}
          >
            {post.title}
          </h3>

          <p
            style={{
              margin: 0,
              fontSize: 13,
              color: "#6b7280",
              lineHeight: 1.65,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {post.excerpt}
          </p>

          <div
            style={{
              marginTop: "auto",
              paddingTop: 14,
              borderTop: "1px solid rgba(0,0,0,0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "#9ca3af" }}>
              <Tag style={{ width: 11, height: 11 }} />
              {post.category}
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5, color: catColor, fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Read <ArrowUpRight style={{ width: 13, height: 13 }} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
