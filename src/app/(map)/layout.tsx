import type { ReactNode } from "react";
import { Logo } from "@/components/ui/Logo";
import { EventMapContainer } from "@/components/event-map-container/EventMapContainer";
import { eventWritesAllowed } from "@/data/db";

export default function MapLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-base-100 flex flex-1 flex-col items-center justify-center font-sans h-dvh">
      <header className="flex w-full items-center justify-between gap-3 px-4 py-3 sm:gap-5 sm:py-4">
        <Logo />
        <h1 className="text-base-content text-right text-[clamp(1.125rem,4vw,2.25rem)] font-semibold leading-tight tracking-tight">
          Boredom Terminator
        </h1>
      </header>
      <main className="bg-base-100 w-full flex-1 relative min-h-0">
        <EventMapContainer eventCreationEnabled={eventWritesAllowed} />
        {children}
      </main>
    </div>
  );
}
