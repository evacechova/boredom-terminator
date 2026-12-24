import { fireEvent, render, screen } from "@testing-library/react";
import { EventMapContainer } from "./EventMapContainer";
import type { MapEvent } from "@/core/events/types";

const originalFetch = globalThis.fetch;

beforeEach(() => {
  globalThis.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ events: focusEvents.slice(0, 1), demoEvents: focusEvents.slice(1) }),
  });
});

afterEach(() => {
  globalThis.fetch = originalFetch;
});

jest.mock("next/dynamic", () => ({
  __esModule: true,
  default: () => {
    return function MockMap({
      events,
      onEventSelect,
      onMapClick,
    }: {
      events: MapEvent[];
      onEventSelect: (id: string, element: HTMLElement | null) => void;
      onMapClick: () => void;
    }) {
      return (
        <>
          {events.map((event, index) => (
            <button
              key={event.id}
              onClick={(clickEvent) => onEventSelect(event.id, clickEvent.currentTarget)}
            >
              {index === 0 ? "Select event" : "Select second"}
            </button>
          ))}
          <button onClick={onMapClick}>Empty map</button>
        </>
      );
    };
  },
}));

it("hides event creation while a detail is open and restores it on close", async () => {
  render(<EventMapContainer />);

  expect(screen.getByRole("link", { name: "Add event" })).toHaveAttribute("href", "/events/new");
  fireEvent.click(await screen.findByRole("button", { name: "Select event" }));
  expect(screen.queryByRole("link", { name: "Add event" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(screen.getByRole("link", { name: "Add event" })).toBeInTheDocument();
});

it("returns focus to the opening marker after Escape", async () => {
  render(<EventMapContainer />);
  const marker = await screen.findByRole("button", { name: "Select event" });
  fireEvent.click(marker);
  expect(screen.getByRole("heading", { name: "Concert" })).toHaveFocus();
  fireEvent.keyDown(window, { key: "Escape" });
  expect(screen.queryByRole("heading", { name: "Concert" })).not.toBeInTheDocument();
  expect(marker).toHaveFocus();
});

const focusEvents: MapEvent[] = [
  {
    id: "event-1",
    title: "Concert",
    category: "concert",
    createdAt: "2026-11-01T12:00:00Z",
    timeZone: "Europe/Prague",
    startsAt: "2026-11-05T18:00:00Z",
    location: { city: "Praha", latitude: 50, longitude: 14 },
  },
  {
    id: "event-2",
    title: "Dance",
    category: "concert",
    createdAt: "2026-11-01T12:00:00Z",
    timeZone: "Europe/Prague",
    startsAt: "2026-11-05T18:00:00Z",
    location: { city: "Praha", latitude: 51, longitude: 15 },
  },
];

it("returns focus to the latest selected marker when the panel closes", async () => {
  render(<EventMapContainer />);
  fireEvent.click(await screen.findByRole("button", { name: "Select event" }));
  const second = screen.getByRole("button", { name: "Select second" });
  fireEvent.click(second);
  expect(screen.getByRole("heading", { name: "Dance" })).toHaveFocus();
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(second).toHaveFocus();
});

it("does not move focus back to a marker when the map closes the panel", async () => {
  render(<EventMapContainer />);
  fireEvent.click(await screen.findByRole("button", { name: "Select event" }));
  const map = screen.getByRole("button", { name: "Empty map" });
  map.focus();
  fireEvent.click(map);
  expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  expect(map).toHaveFocus();
});

it("retries a failed request and displays the recovered events", async () => {
  globalThis.fetch = jest
    .fn()
    .mockResolvedValueOnce({ ok: false })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({ events: focusEvents, demoEvents: [] }),
    });
  render(<EventMapContainer />);

  expect(screen.getByRole("status")).toHaveTextContent("Loading events...");
  expect(await screen.findByRole("alert")).toHaveTextContent("Events couldn't load.");
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Add event" })).toBeInTheDocument();
  expect(globalThis.fetch).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByRole("button", { name: "Try again" }));

  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  expect(screen.getByRole("status")).toHaveTextContent("Loading events...");
  expect(screen.queryByRole("button", { name: "Try again" })).not.toBeInTheDocument();

  const marker = await screen.findByRole("button", { name: "Select event" });
  expect(globalThis.fetch).toHaveBeenCalledTimes(2);
  expect(globalThis.fetch).toHaveBeenCalledWith("/api/events");
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  fireEvent.click(marker);
  expect(screen.getByRole("heading", { name: "Concert" })).toBeInTheDocument();
});
