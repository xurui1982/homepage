import { NextRequest, NextResponse } from "next/server";
import { incrementView, getViewCount } from "@/lib/db";

export async function POST(req: NextRequest) {
  const { slug } = await req.json();
  if (!slug || typeof slug !== "string") {
    return NextResponse.json({ count: 0 });
  }
  const row = incrementView.get(slug);
  return NextResponse.json({ count: row?.count ?? 0 });
}

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ count: 0 });
  }
  const row = getViewCount.get(slug);
  return NextResponse.json({ count: row?.count ?? 0 });
}
