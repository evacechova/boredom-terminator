import { listEvents } from "@/data/events";

export async function GET(): Promise<Response> {
  const events = await listEvents();
  return Response.json({ events });
}
