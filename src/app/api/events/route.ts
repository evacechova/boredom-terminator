import type { ZodError } from "zod";
import { eventInputSchema } from "@/core/events/event-input-schema";
import { eventWritesAllowed } from "@/data/db";
import { listEvents, createEvent } from "@/data/events";
import { createSeedEvents } from "@/data/seed-events";

export async function GET(): Promise<Response> {
  try {
    const demoEvents = createSeedEvents(new Date());
    const events = await listEvents();
    return Response.json({ demoEvents, events });
  } catch {
    return Response.json({ error: { message: "Events couldn't load." } }, { status: 500 });
  }
}

function getFieldErrors(error: ZodError): Record<string, string> {
  const fields: Record<string, string> = {};

  for (const issue of error.issues) {
    const field = issue.path[0];

    if (typeof field === "string") {
      fields[field] ??= issue.message;
    }
  }

  return fields;
}

export async function POST(request: Request): Promise<Response> {
  if (!eventWritesAllowed) {
    return Response.json({ error: { message: "Event creation is unavailable." } }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: { message: "Invalid JSON." } }, { status: 400 });
  }
  const result = eventInputSchema.safeParse(body);
  if (!result.success) {
    const fields = getFieldErrors(result.error);
    return Response.json({ error: { message: "Invalid event data.", fields } }, { status: 422 });
  }

  try {
    const event = await createEvent(result.data);
    return Response.json({ event }, { status: 201 });
  } catch {
    return Response.json({ error: { message: "Event could not be created." } }, { status: 500 });
  }
}
