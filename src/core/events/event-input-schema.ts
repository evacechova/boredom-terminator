import { z } from "zod";
import { getDefaultEventEnd } from "./get-default-event-end";
import { localDateTimeToUtc } from "./local-date-time-to-utc";
import { eventCategories } from "./types";

const timeErrors = {
  invalid_time_zone: "Check the time zone.",
  nonexistent_time: "Time is skipped. Pick another.",
  ambiguous_time: "Time repeats. Pick another.",
};

const resolveEnd = (date?: string, time?: string) => {
  if (!date && !time) {
    return;
  }
  if (!date) {
    return { field: "endDate", message: "Enter an end date." };
  }
  if (!time) {
    return { field: "endTime", message: "Enter an end time." };
  }
  const end = localDateTimeToUtc(date, time, "Europe/Prague");
  if (!end.ok) {
    if (end.error === "invalid_input") {
      return null;
    }
    return { field: "endTime", message: timeErrors[end.error] };
  }
  return end.value;
};

const schedule = z
  .object({
    startDate: z.iso.date("Enter a start date."),
    startTime: z.iso.time({ precision: -1, error: "Enter a start time." }),
    endDate: z.union([z.iso.date(), z.literal("")], "Enter a valid end date.").optional(),
    endTime: z
      .union([z.iso.time({ precision: -1 }), z.literal("")], "Enter a valid end time.")
      .optional(),
  })
  .superRefine(({ startDate, startTime, endDate, endTime }, ctx) => {
    const error = (field: string, message: string) =>
      ctx.addIssue({ code: "custom", path: [field], message });

    const start = localDateTimeToUtc(startDate, startTime, "Europe/Prague");
    if (!start.ok && start.error !== "invalid_input") {
      error("startTime", timeErrors[start.error]);
    }

    const end = resolveEnd(endDate, endTime);
    if (end === null) {
      return;
    }
    if (typeof end === "object") {
      return error(end.field, end.message);
    }
    if (!start.ok) {
      return;
    }

    const endMs = Date.parse(end ?? getDefaultEventEnd(start.value));
    if (endMs <= Date.parse(start.value)) {
      return error("endTime", "End must be after the start.");
    }
    if (endMs <= Date.now()) {
      error(end ? "endTime" : "startTime", "The event must end in the future.");
    }
  });

const details = z.object({
  title: z.string().trim().min(1, "Enter a title.").max(100, "Use at most 100 characters."),
  category: z.enum(eventCategories, "Choose a category."),
  latitude: z.number("Enter a latitude.").min(-90, "Minimum is −90.").max(90, "Maximum is 90."),
  longitude: z
    .number("Enter a longitude.")
    .min(-180, "Minimum is −180.")
    .max(180, "Maximum is 180."),
  venueName: z.string().trim().max(120, "Use at most 120 characters.").optional(),
  description: z.string().max(500, "Use at most 500 characters.").optional(),
  sourceUrl: z
    .string()
    .trim()
    .max(2048, "Use at most 2048 characters.")
    .pipe(z.union([z.url({ protocol: /^https?$/ }), z.literal("")], "Enter an HTTP or HTTPS link."))
    .optional(),
});

export const eventInputSchema = details.and(schedule);
export type EventFormValues = z.input<typeof eventInputSchema>;
export type CreateEventInput = z.output<typeof eventInputSchema>;
