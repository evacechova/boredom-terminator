import { EventForm } from "@/components/event-form/EventForm";
import { eventWritesAllowed } from "@/data/db";

export const dynamic = "force-dynamic";

export default function NewEventPage() {
  if (!eventWritesAllowed) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[1100] overflow-y-auto bg-base-100 sm:absolute sm:inset-auto sm:right-4 sm:bottom-4 sm:max-h-[calc(100%-2rem)] sm:w-96 sm:rounded-box sm:shadow-lg">
      <EventForm />
    </div>
  );
}
