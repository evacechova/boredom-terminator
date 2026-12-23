"use client";

import dynamic from "next/dynamic";
import { useSelectedLayoutSegment } from "next/navigation";
import type { MapEvent } from "@/core/events/types";
import { useState, useRef, useEffect } from "react";
import { EventPanel } from "./event-panel/EventPanel";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PlusIcon } from "@heroicons/react/24/outline";

type SelectedEventId = string | null;
type EventsResponse = {
  events: MapEvent[];
  demoEvents: MapEvent[];
};

async function fetchEvents(): Promise<EventsResponse> {
  const response = await fetch("/api/events");
  if (!response.ok) {
    throw new Error("Events couldn't load.");
  }
  return response.json();
}

const LeafletMap = dynamic(
  () => import("./leaflet-map/LeafletMap").then((module) => module.LeafletMap),
  {
    ssr: false,
    loading: () => {
      return (
        <div
          role="status"
          className="event-map-loading absolute inset-0 flex items-center justify-center gap-2"
        >
          <span className="loading loading-spinner loading-md" aria-hidden="true"></span>
          Loading map…
        </div>
      );
    },
  },
);

function useEventList(isMapPage: boolean) {
  const [eventsResponse, setEventsResponse] = useState<EventsResponse | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!isMapPage) {
      return;
    }

    let ignore = false;

    async function loadEvents() {
      try {
        const response = await fetchEvents();
        if (!ignore) {
          setEventsResponse(response);
          setLoadError(null);
        }
      } catch {
        if (!ignore) {
          setLoadError("Events couldn't load.");
        }
      }
    }

    loadEvents();

    return () => {
      ignore = true;
    };
  }, [isMapPage, retryCount]);

  const events =
    isMapPage && eventsResponse ? [...eventsResponse.events, ...eventsResponse.demoEvents] : [];
  const isLoading = eventsResponse === null && loadError === null;
  const handleRetry = () => {
    setLoadError(null);
    setRetryCount((count) => count + 1);
  };

  return { events, isLoading, loadError, handleRetry };
}

export const EventMapContainer = ({
  eventCreationEnabled = true,
}: {
  eventCreationEnabled?: boolean;
}) => {
  const isMapPage = useSelectedLayoutSegment() !== "events";
  const isFormOpen = !isMapPage && eventCreationEnabled;
  const { events, isLoading, loadError, handleRetry } = useEventList(isMapPage);
  const [selectedEventId, setSelectedEventId] = useState<SelectedEventId>(null);
  const lastFocusedMarkerRef = useRef<HTMLElement | null>(null);
  const selectedEvent = events.find((event) => event.id === selectedEventId);
  const handleEventSelect = (eventId: string, markerElement: HTMLElement | null) => {
    lastFocusedMarkerRef.current = markerElement;
    setSelectedEventId(eventId);
  };

  const handlePanelClose = () => {
    const marker = lastFocusedMarkerRef.current;
    lastFocusedMarkerRef.current = null;
    setSelectedEventId(null);
    if (marker?.isConnected) {
      marker.focus();
    }
  };

  const handleMapClick = () => {
    lastFocusedMarkerRef.current = null;
    setSelectedEventId(null);
  };

  return (
    <div className={`absolute inset-0 ${isFormOpen ? "max-sm:invisible" : ""}`}>
      <LeafletMap
        events={events}
        selectedEventId={selectedEventId}
        onEventSelect={handleEventSelect}
        onMapClick={handleMapClick}
      />

      {isMapPage && (
        <>
          {isLoading && (
            <p
              role="status"
              className="absolute top-4 right-4 left-16 z-[1000] rounded-box bg-base-100 p-3 shadow-sm sm:left-auto"
            >
              Loading events...
            </p>
          )}
          {loadError && (
            <div
              role="alert"
              className="absolute top-4 right-4 left-16 z-[1000] rounded-box bg-base-100 p-3 shadow-sm sm:left-auto"
            >
              <p>{loadError}</p>
              <button type="button" className="btn btn-sm mt-2" onClick={handleRetry}>
                Try again
              </button>
            </div>
          )}
          {selectedEvent && <EventPanel event={selectedEvent} onClose={handlePanelClose} />}
          {!selectedEvent && eventCreationEnabled && (
            <ButtonLink
              href="/events/new"
              aria-label="Add event"
              className="btn-circle fixed right-4 bottom-[max(2rem,env(safe-area-inset-bottom))] z-[1000] size-[clamp(3rem,8vw,4rem)] shadow-lg sm:right-6"
            >
              <PlusIcon aria-hidden="true" className="size-1/2" strokeWidth={2} />
            </ButtonLink>
          )}
        </>
      )}
    </div>
  );
};
