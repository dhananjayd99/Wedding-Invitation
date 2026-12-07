import type { WeddingEvent } from "@/config/wedding";

function toIcsUtc(isoTimestamp: string): string {
  const date = new Date(isoTimestamp);
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

export function buildIcsCalendar(events: readonly WeddingEvent[]): string {
  const nowStamp = toIcsUtc(new Date().toISOString());

  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ek Pahadi Kahani//Aayush and Pooja Wedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
  ];

  for (const event of events) {
    lines.push(
      "BEGIN:VEVENT",
      `UID:${event.id}-ek-pahadi-kahani-2027@kathgodam`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART:${toIcsUtc(event.isoTimestamp)}`,
      `DTEND:${toIcsUtc(event.endIsoTimestamp)}`,
      `SUMMARY:${escapeIcsText(`Aayush & Pooja — ${event.name}`)}`,
      `LOCATION:${escapeIcsText(`${event.venue}, ${event.address}`)}`,
      `DESCRIPTION:${escapeIcsText(event.culturalNote)}`,
      "END:VEVENT"
    );
  }

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

export function downloadIcsFile(
  filename: string,
  events: readonly WeddingEvent[]
): void {
  const content = buildIcsCalendar(events);
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
