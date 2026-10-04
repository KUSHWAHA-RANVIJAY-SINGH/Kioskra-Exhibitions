import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Exhibition from "@/lib/models/Exhibition";
import { DEFAULT_EXHIBITIONS } from "@/lib/defaultExhibitions";

export async function GET() {
  try {
    await connectDB();
    let exhibitions = await Exhibition.find({}).sort({ createdAt: -1 });

    // Seed default exhibitions if collection is empty
    if (exhibitions.length === 0 && DEFAULT_EXHIBITIONS.length > 0) {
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
        exhibitions = await Exhibition.find({}).sort({ createdAt: -1 });
      } catch (seedErr) {
        console.warn("Exhibitions auto-seed notice:", seedErr);
      }
    }

    return NextResponse.json({ success: true, exhibitions }, { status: 200 });
  } catch (error: unknown) {
    console.error("GET /api/exhibitions Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch exhibitions." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();
    const body = await request.json();

    const {
      title,
      slug,
      category,
      subtitle,
      dates,
      monthYear,
      venue,
      shortVenue,
      description,
      officialUrl,
      halls,
      logoType,
      logoSrc,
      logoText,
      badgeBg,
      status,
    } = body;

    if (!title || !dates || !venue || !description) {
      return NextResponse.json(
        { error: "Title, dates, venue, and description are required." },
        { status: 400 }
      );
    }

    const generatedSlug =
      slug ||
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "") + `-${Date.now()}`;

    const exhibition = await Exhibition.create({
      title,
      slug: generatedSlug,
      category: category || "General",
      subtitle: subtitle || "",
      dates: dates || "TBD",
      monthYear: monthYear || "2026",
      venue: venue || "Delhi NCR",
      shortVenue: shortVenue || venue,
      description,
      officialUrl: officialUrl || "https://kioskra.com",
      halls: halls || "",
      logoType: logoType || "mark",
      logoSrc: logoSrc || "",
      logoText: logoText || "",
      badgeBg: badgeBg || "",
      status: status || "Published",
    });

    return NextResponse.json({ success: true, exhibition }, { status: 201 });
  } catch (error: any) {
    console.error("POST /api/exhibitions Error:", error);
    if (error.code === 11000) {
      return NextResponse.json(
        { error: "An exhibition with this slug already exists." },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Failed to create exhibition." },
      { status: 500 }
    );
  }
}
