import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Exhibition from "@/lib/models/Exhibition";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, { params }: RouteParams) {
  try {
    await connectDB();
    const resolvedParams = await params;
    const body = await request.json();

    const {
      title,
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

    const exhibition = await Exhibition.findByIdAndUpdate(
      resolvedParams.id,
      {
        title,
        category: category || "General",
        subtitle: subtitle || "",
        dates,
        monthYear: monthYear || "2026",
        venue,
        shortVenue: shortVenue || venue,
        description,
        officialUrl: officialUrl || "https://kioskra.com",
        halls: halls || "",
        logoType: logoType || "mark",
        logoSrc: logoSrc || "",
        logoText: logoText || "",
        badgeBg: badgeBg || "",
        status: status || "Published",
      },
      { new: true }
    );

    if (!exhibition) {
      return NextResponse.json({ error: "Exhibition not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, exhibition }, { status: 200 });
  } catch (error: unknown) {
    console.error("PUT /api/exhibitions/[id] Error:", error);
    return NextResponse.json(
      { error: "Failed to update exhibition." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request, { params }: RouteParams) {
  try {
    await connectDB();
    const resolvedParams = await params;

    const exhibition = await Exhibition.findByIdAndDelete(resolvedParams.id);

    if (!exhibition) {
      return NextResponse.json({ error: "Exhibition not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Exhibition deleted successfully." }, { status: 200 });
  } catch (error: unknown) {
    console.error("DELETE /api/exhibitions/[id] Error:", error);
    return NextResponse.json(
      { error: "Failed to delete exhibition." },
      { status: 500 }
    );
  }
}
