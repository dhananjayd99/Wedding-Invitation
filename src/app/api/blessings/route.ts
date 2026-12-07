import { NextResponse } from "next/server";
import { appendBlessing, readWeddingStore } from "@/lib/wedding-store";

export async function GET() {
  const store = await readWeddingStore();
  return NextResponse.json({
    blessings: store.blessings.slice(0, 30),
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const relation =
      typeof body.relation === "string" && body.relation.trim().length > 0
        ? body.relation.trim().slice(0, 60)
        : "Family & Friends";
    const message =
      typeof body.message === "string" ? body.message.trim() : "";

    if (name.length < 2 || name.length > 80) {
      return NextResponse.json(
        { error: "Please enter your name (2–80 characters)." },
        { status: 400 }
      );
    }

    if (message.length < 4 || message.length > 400) {
      return NextResponse.json(
        { error: "Please write a short blessing (4–400 characters)." },
        { status: 400 }
      );
    }

    const created = await appendBlessing({ name, relation, message });
    return NextResponse.json({ ok: true, blessing: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Could not save blessing. Please try again." },
      { status: 500 }
    );
  }
}
