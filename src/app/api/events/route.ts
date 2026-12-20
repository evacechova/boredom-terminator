import { listEvents } from "@/data/events";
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
