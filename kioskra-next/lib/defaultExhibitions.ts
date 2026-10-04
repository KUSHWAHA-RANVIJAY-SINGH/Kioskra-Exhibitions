export interface ExhibitionCalendarItem {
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
  slug?: string;
}

export const DEFAULT_EXHIBITIONS: ExhibitionCalendarItem[] = [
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
    badgeBg: "linear-gradient(145deg, #ffffff 54%, #eef5ff)",
    slug: "medicall-2026"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #eaf8f1)",
    slug: "rei-2026"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #ebfaf6)",
    slug: "semicon-2026"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #fff1df)",
    slug: "bauma-2026"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #fff0f2)",
    slug: "health-2026"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #eef3ff)",
    slug: "tech-2026"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #fff7ea)",
    slug: "food-2027"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #f3f4ff)",
    slug: "auto-2027"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #f3ecff)",
    slug: "textile-2027"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #edf4ff)",
    slug: "logistics-2026"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #fff0f2)",
    slug: "print-2027"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #edf4ff)",
    slug: "tradefair-2026"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #fff4e8)",
    slug: "bookfair-2027"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #f3ecff)",
    slug: "fashion-2027"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #fff0f2)",
    slug: "jewellery-2027"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #ebfaf6)",
    slug: "electronics-2026"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #f2f7ff)",
    slug: "packaging-2027"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #edf9f3)",
    slug: "pharma-2027"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #eef3ff)",
    slug: "smart-2027"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #f4f3ff)",
    slug: "safety-2026"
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
    badgeBg: "linear-gradient(145deg, #ffffff 50%, #f4f6ff)",
    slug: "pap-2026"
  }
];
