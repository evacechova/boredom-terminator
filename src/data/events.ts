import type { EventCategory, MapEvent } from "@/core/events/types";
import { sql } from "./db";

type EventRow = {
  id: string;
  title: string;
  category: EventCategory;
  city: string;
  latitude: number;
  longitude: number;
  description: string | null;
  sourceUrl: string | null;
  address: string | null;
  startsAt: Date;
  endsAt: Date;
  timeZone: string;
  createdAt: Date;
};

type NewEvent = Omit<MapEvent, "id" | "createdAt"> & { endsAt: string };

function toMapEvent(row: EventRow): MapEvent {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    location: {
      city: row.city,
      latitude: row.latitude,
      longitude: row.longitude,
    },
    startsAt: row.startsAt.toISOString(),
    endsAt: row.endsAt.toISOString(),
    timeZone: row.timeZone,
    createdAt: row.createdAt.toISOString(),
    description: row.description ?? undefined,
    sourceUrl: row.sourceUrl ?? undefined,
    address: row.address ?? undefined,
  };
}

export async function listEvents(): Promise<MapEvent[]> {
  const rows = (await sql`
    SELECT id, title, category, city, latitude, longitude, description,
      source_url AS "sourceUrl",
      COALESCE(address, venue_name) AS address,
      starts_at AS "startsAt",
      ends_at AS "endsAt",
      time_zone AS "timeZone",
      created_at AS "createdAt"
    FROM events
  `) as EventRow[];
  return rows.map(toMapEvent);
}

export async function createEvent(input: NewEvent): Promise<MapEvent> {
  const { city, latitude, longitude } = input.location;
  const address = input.address || null;
  const [row] = (await sql`
    INSERT INTO events (
      title, category, city, latitude, longitude, starts_at, ends_at, time_zone,
      description, source_url, address, venue_name
    )
    VALUES (
      ${input.title}, ${input.category}, ${city}, ${latitude}, ${longitude},
      ${input.startsAt}, ${input.endsAt}, ${input.timeZone},
      ${input.description || null}, ${input.sourceUrl || null}, ${address}, ${address}
    )
    RETURNING id, title, category, city, latitude, longitude, description,
      source_url AS "sourceUrl",
      address,
      starts_at AS "startsAt",
      ends_at AS "endsAt",
      time_zone AS "timeZone",
      created_at AS "createdAt"
  `) as EventRow[];

  if (!row) {
    throw new Error("Event insert did not return a row.");
  }

  return toMapEvent(row);
}
