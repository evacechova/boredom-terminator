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
  venueName: string | null;
  startsAt: Date;
  endsAt: Date;
  createdAt: Date;
};

export async function listEvents(): Promise<MapEvent[]> {
  const rows = (await sql`
    SELECT id, title, category, city, latitude, longitude, description,
      source_url AS "sourceUrl",
      venue_name AS "venueName",
      starts_at AS "startsAt",
      ends_at AS "endsAt",
      created_at AS "createdAt"
    FROM events
  `) as EventRow[];
  return rows.map((row) => ({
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
    createdAt: row.createdAt.toISOString(),
    description: row.description ?? undefined,
    sourceUrl: row.sourceUrl ?? undefined,
    venueName: row.venueName ?? undefined,
  }));
}
