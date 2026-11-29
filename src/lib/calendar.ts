import { wedding } from "@/lib/wedding";

function toICSDate(iso: string) {
  return new Date(iso).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

export function getGoogleCalendarUrl(type: "nikah" | "valima" = "valima") {
  const event = type === "nikah" ? wedding.nikah : wedding.valima;
  const start = toICSDate(event.dateISO);
  // Default duration 4 hours
  const end = toICSDate(new Date(new Date(event.dateISO).getTime() + 4 * 3600000).toISOString());
  const title = `${event.title} — ${wedding.groom.name} & ${wedding.bride.name}`;
  const details = `In the name of Allah, Most Gracious, Most Merciful.\n\nYou are cordially invited to the ${event.title} of ${wedding.groom.fullName} & ${wedding.bride.fullName}.\n\nDate: ${event.dateLabel}\nTime: ${event.timeLabel}\nVenue: ${event.venueName}, ${event.address}\n\nDirections: ${event.mapsUrl}`;
  const location = `${event.venueName}, ${event.address}`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${start}/${end}`,
    details: details,
    location: location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function openGoogleCalendar(type: "nikah" | "valima" = "valima") {
  if (typeof window !== "undefined") {
    window.open(getGoogleCalendarUrl(type), "_blank", "noopener,noreferrer");
  }
}

/** Builds and downloads an .ics file for the wedding event. */
export function downloadInvite(type: "nikah" | "valima" = "valima") {
  const event = type === "nikah" ? wedding.nikah : wedding.valima;
  const start = toICSDate(event.dateISO);
  const end = toICSDate(new Date(new Date(event.dateISO).getTime() + 4 * 3600000).toISOString());

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invitation//EN",
    "BEGIN:VEVENT",
    `UID:${Date.now()}@wedding`,
    `DTSTAMP:${toICSDate(new Date().toISOString())}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${event.title} — ${wedding.groom.name} & ${wedding.bride.name}`,
    `LOCATION:${event.venueName}\\, ${event.address}`,
    `DESCRIPTION:We cordially invite you to the ${event.title} of ${wedding.groom.fullName} & ${wedding.bride.fullName}.`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${type}-invitation.ics`;
  a.click();
  URL.revokeObjectURL(url);
}
