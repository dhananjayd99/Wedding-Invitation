import { NextResponse } from "next/server";
import { readWeddingStore, ringTempleBell } from "@/lib/wedding-store";

export async function GET() {
  const store = await readWeddingStore();
  return NextResponse.json({
    bellCount: store.bellCount,
    chitthis: store.bellChitthis.slice(0, 12),
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<
      string,
      unknown
    >;
    const author =
      typeof body.author === "string" ? body.author.trim().slice(0, 50) : "";
    const wish =
      typeof body.wish === "string" ? body.wish.trim().slice(0, 180) : "";

    const result = await ringTempleBell(author, wish);
    return NextResponse.json(
      {
        ok: true,
        bellCount: result.bellCount,
        chitthi: result.chitthi ?? null,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to record temple bell ring right now." },
      { status: 500 }
    );
  }
}
