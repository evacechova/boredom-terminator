import { EventForm } from "@/components/event-form/EventForm";
import { eventWritesAllowed } from "@/data/db";

export const dynamic = "force-dynamic";

export default function NewEventPage() {
  if (!eventWritesAllowed) {
    return null;
  }

  return <EventForm />;
}
