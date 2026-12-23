import { z } from "zod";
import { defaultEventCity, defaultEventTimeZone } from "@/config/app-config";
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
  const end = localDateTimeToUtc(date, time, defaultEventTimeZone);
  if (!end.ok) {
    const message =
      end.error === "invalid_input" ? "Enter a valid end date and time." : timeErrors[end.error];
    return { field: "endTime", message };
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
  .transform((fields, ctx) => {
    const { startDate, startTime, endDate, endTime } = fields;
    const error = (field: string, message: string) =>
      ctx.addIssue({ code: "custom", path: [field], message });

    const start = localDateTimeToUtc(startDate, startTime, defaultEventTimeZone);
    if (!start.ok) {
      const message =
        start.error === "invalid_input"
          ? "Enter a valid start date and time."
          : timeErrors[start.error];
      error("startTime", message);
    }

    const end = resolveEnd(endDate, endTime);
    if (typeof end === "object") {
      error(end.field, end.message);
      return z.NEVER;
    }
    if (!start.ok) {
      return z.NEVER;
    }

    const startsAt = start.value;
    const endsAt = end ?? getDefaultEventEnd(startsAt);
    const endMs = Date.parse(endsAt);
    if (endMs <= Date.parse(startsAt)) {
      error("endTime", "End must be after the start.");
      return z.NEVER;
    }
    if (endMs <= Date.now()) {
      error(end ? "endTime" : "startTime", "The event must end in the future.");
      return z.NEVER;
    }

    return { ...fields, startsAt, endsAt, timeZone: defaultEventTimeZone };
  });

const location = z
  .object({
    latitude: z.number("Enter a latitude.").min(-90, "Minimum is −90.").max(90, "Maximum is 90."),
    longitude: z
      .number("Enter a longitude.")
      .min(-180, "Minimum is −180.")
      .max(180, "Maximum is 180."),
  })
  .transform((fields) => {
    const location = {
      city: defaultEventCity,
      latitude: fields.latitude,
      longitude: fields.longitude,
    };
    return { ...fields, location };
  });

const details = z.object({
  title: z.string().trim().min(1, "Enter a title.").max(100, "Use at most 100 characters."),
  category: z.enum(eventCategories, "Choose a category."),
  venueName: z.string().trim().max(120, "Use at most 120 characters.").optional(),
  description: z.string().max(500, "Use at most 500 characters.").optional(),
  sourceUrl: z
    .string()
    .trim()
    .max(2048, "Use at most 2048 characters.")
    .pipe(z.union([z.url({ protocol: /^https?$/ }), z.literal("")], "Enter an HTTP or HTTPS link."))
    .optional(),
});

export const eventInputSchema = details.and(schedule).and(location);
export type EventFormValues = z.input<typeof eventInputSchema>;
export type CreateEventInput = z.output<typeof eventInputSchema>;
