import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { EventForm } from "./EventForm";

const originalFetch = globalThis.fetch;
const fetchMock = jest.fn();
const futureDate = "2099-01-15";

beforeEach(() => {
  fetchMock.mockReset();
  globalThis.fetch = fetchMock;
});

afterEach(() => {
  globalThis.fetch = originalFetch;
});

function fillRequiredFields() {
  fireEvent.change(screen.getByLabelText(/^Title/), { target: { value: "Concert" } });
  fireEvent.change(screen.getByLabelText(/^Category/), { target: { value: "concert" } });
  fireEvent.change(screen.getByLabelText(/^Start date/), { target: { value: futureDate } });
  fireEvent.change(screen.getByLabelText(/^Start time/), { target: { value: "18:00" } });
  fireEvent.change(screen.getByLabelText(/^Latitude/), { target: { value: "50.08" } });
  fireEvent.change(screen.getByLabelText(/^Longitude/), { target: { value: "14.42" } });
}

it("updates the end time error when the user changes and leaves the start time", async () => {
  render(<EventForm />);

  const startTime = screen.getByLabelText(/^Start time/);
  const endTime = screen.getByLabelText("End time");
  fireEvent.change(screen.getByLabelText(/^Start date/), { target: { value: futureDate } });
  fireEvent.change(screen.getByLabelText("End date"), { target: { value: futureDate } });
  fireEvent.change(endTime, { target: { value: "20:00" } });

  fireEvent.change(startTime, { target: { value: "21:00" } });
  fireEvent.blur(startTime);

  expect(await screen.findByText("End must be after the start.")).toBeVisible();
  expect(endTime).toHaveAccessibleDescription("End must be after the start.");

  fireEvent.change(startTime, { target: { value: "18:00" } });
  fireEvent.blur(startTime);

  await waitFor(() => expect(endTime).toHaveAttribute("aria-invalid", "false"));
  expect(screen.queryByText("End must be after the start.")).not.toBeInTheDocument();
});

it("shows API validation errors at their fields and focuses the first one without losing input", async () => {
  fetchMock.mockResolvedValueOnce({
    status: 422,
    json: async () => ({
      error: {
        fields: {
          latitude: "Check the latitude.",
          startTime: "Check the start time.",
        },
      },
    }),
  });
  render(<EventForm />);
  fillRequiredFields();
  fireEvent.change(screen.getByLabelText("Address"), { target: { value: "Letenské sady" } });

  fireEvent.click(screen.getByRole("button", { name: "Add event" }));

  expect(await screen.findByText("Check the start time.")).toBeVisible();
  expect(screen.getByLabelText(/^Start time/)).toHaveFocus();
  expect(screen.getByLabelText(/^Start time/)).toHaveAccessibleDescription("Check the start time.");
  expect(screen.getByLabelText(/^Latitude/)).toHaveAccessibleDescription("Check the latitude.");
  expect(screen.getByRole("form", { name: "Add event" })).toHaveFormValues({
    title: "Concert",
    category: "concert",
    startDate: futureDate,
    startTime: "18:00",
    latitude: 50.08,
    longitude: 14.42,
    address: "Letenské sady",
  });
});

it("prevents a second POST while saving and confirms success after the API responds", async () => {
  const pendingResponse = Promise.withResolvers<{ status: number }>();
  fetchMock.mockReturnValueOnce(pendingResponse.promise);
  render(<EventForm />);
  fillRequiredFields();
  const button = screen.getByRole("button", { name: "Add event" });

  fireEvent.click(button);

  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
  expect(button).toBeDisabled();
  expect(screen.queryByText("Event added.")).not.toBeInTheDocument();
  fireEvent.click(button);
  expect(fetchMock).toHaveBeenCalledTimes(1);

  pendingResponse.resolve({ status: 201 });

  expect(await screen.findByText("Event added.")).toBeVisible();
  expect(button).toBeEnabled();
});

it("keeps the form available after a network failure without retrying the POST", async () => {
  fetchMock.mockRejectedValueOnce(new TypeError("Failed to fetch"));
  render(<EventForm />);
  fillRequiredFields();
  const button = screen.getByRole("button", { name: "Add event" });

  fireEvent.click(button);

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Couldn't confirm whether the event was saved.",
  );
  expect(screen.queryByText("Event added.")).not.toBeInTheDocument();
  expect(screen.getByLabelText(/^Title/)).toHaveValue("Concert");
  expect(button).toBeEnabled();
  expect(fetchMock).toHaveBeenCalledTimes(1);
});
