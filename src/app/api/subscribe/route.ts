import { NextRequest, NextResponse } from "next/server";
import { insertSubscriber } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();
    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json({ ok: true });
    }
    insertSubscriber.run(email.trim().toLowerCase());
  } catch {
    // always return success to prevent enumeration
  }
  return NextResponse.json({ ok: true });
}
