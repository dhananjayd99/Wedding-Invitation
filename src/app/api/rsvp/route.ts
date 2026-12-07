import { NextResponse } from "next/server";
import { WEDDING_CONFIG } from "@/config/wedding";
import { appendRsvp, readWeddingStore } from "@/lib/wedding-store";

const VALID_EVENT_IDS = new Set<string>(
  WEDDING_CONFIG.events.map((event) => event.id)
);

export async function GET() {
  const store = await readWeddingStore();
  const totalGuests = store.rsvps.reduce(
    (sum, item) => sum + item.guestsCount,
    0
  );

  const eventCounts: Record<string, number> = {};
  for (const event of WEDDING_CONFIG.events) {
    eventCounts[event.id] = 0;
  }
  for (const rsvp of store.rsvps) {
    for (const eventId of rsvp.attendingEvents) {
      if (eventId in eventCounts) {
        eventCounts[eventId] += rsvp.guestsCount;
      }
    }
  }

  return NextResponse.json({
    rsvpCount: store.rsvps.length,
    totalGuests,
    eventCounts,
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const side =
      body.side === "Pathak" || body.side === "Joshi" || body.side === "Both"
        ? body.side
        : "Both";
    const rawGuests = Number(body.guestsCount);
    const guestsCount = Number.isFinite(rawGuests)
      ? Math.min(12, Math.max(1, Math.round(rawGuests)))
      : 1;
    const rawEvents = Array.isArray(body.attendingEvents)
      ? body.attendingEvents
      : [];
    const attendingEvents = rawEvents.filter(
      (id): id is string => typeof id === "string" && VALID_EVENT_IDS.has(id)
    );
    const travelNote =
      typeof body.travelNote === "string"
        ? body.travelNote.trim().slice(0, 400)
        : "";
    const blessing =
      typeof body.blessing === "string"
        ? body.blessing.trim().slice(0, 400)
        : "";

    if (name.length < 2 || name.length > 80) {
      return NextResponse.json(
        { error: "Please enter your full name (2–80 characters)." },
        { status: 400 }
      );
    }

    if (phone.length < 7 || phone.length > 20) {
      return NextResponse.json(
        { error: "Please enter a valid contact phone number." },
        { status: 400 }
      );
    }

    if (attendingEvents.length === 0) {
      return NextResponse.json(
        { error: "Please select at least one wedding celebration to attend." },
        { status: 400 }
      );
    }

    const result = await appendRsvp(
      {
        name,
        phone,
        side,
        guestsCount,
        attendingEvents,
        travelNote,
      },
      blessing
    );

    return NextResponse.json(
      {
        ok: true,
        id: result.rsvp.id,
        blessing: result.blessing ?? null,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process RSVP right now. Please try again." },
      { status: 500 }
    );
  }
}
