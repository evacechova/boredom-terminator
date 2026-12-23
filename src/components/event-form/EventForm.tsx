"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  eventInputSchema,
  type EventFormValues,
  type CreateEventInput,
} from "@/core/events/event-input-schema";
import { eventCategories } from "@/core/events/types";

const scheduleFields = ["startDate", "startTime", "endDate", "endTime"] as const;
const validationErrorResponse = z.object({
  error: z.object({ fields: z.record(z.string(), z.string().min(1)) }),
});

export const EventForm = () => {
  const [edited, setEdited] = useState<keyof EventFormValues | null>(null);
  const [checked, setChecked] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    getValues,
    setError,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<EventFormValues, unknown, CreateEventInput>({
    resolver: zodResolver(eventInputSchema),
    reValidateMode: "onSubmit",
  });

  const applyServerFieldErrors = async (response: Response): Promise<boolean> => {
    const body: unknown = await response.json().catch(() => undefined);
    const result = validationErrorResponse.safeParse(body);
    if (!result.success) {
      return false;
    }

    const { fields } = result.data.error;
    const formFields = Object.keys(getValues()) as (keyof EventFormValues)[];
    const invalidFields = formFields.filter((name) => Object.hasOwn(fields, name));
    invalidFields.forEach((name, index) => {
      setError(name, { type: "server", message: fields[name] }, { shouldFocus: index === 0 });
    });

    return invalidFields.length > 0;
  };

  const submitEvent = async (data: CreateEventInput) => {
    setChecked(false);
    setSubmitError("");

    try {
      const response = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.status === 201) {
        setChecked(true);
        return;
      }
      if (response.status === 422 && (await applyServerFieldErrors(response))) {
        return;
      }

      setSubmitError("Couldn't save the event.");
    } catch {
      setSubmitError("Couldn't confirm whether the event was saved. Check your connection.");
    }
  };

  const field = (name: keyof EventFormValues, label: string, type = "text", required = false) => {
    const message = errors[name]?.message;
    const props = {
      ...register(name, {
        valueAsNumber: type === "number",
        onChange: () => {
          setEdited(name);
          setChecked(false);
        },
        onBlur: () => {
          if (edited !== name) {
            return;
          }
          setEdited(null);
          if (scheduleFields.some((key) => key === name)) {
            void trigger([name, ...scheduleFields.filter((key) => errors[key])]);
          } else {
            void trigger(name);
          }
        },
      }),
      id: name,
      required,
      "aria-invalid": !!message,
      "aria-describedby": message ? name + "-error" : undefined,
    };

    return (
      <div className="grid min-w-0 content-start gap-1">
        <label className="text-sm font-medium" htmlFor={name}>
          {label}
          {required && " *"}
        </label>
        {type === "select" ? (
          <select {...props} className="select w-full">
            <option value="">Choose a category</option>
            {eventCategories.map((category) => (
              <option key={category} value={category}>
                {category[0].toUpperCase() + category.slice(1).replaceAll("_", " ")}
              </option>
            ))}
          </select>
        ) : type === "textarea" ? (
          <textarea {...props} className="textarea w-full" rows={4} />
        ) : (
          <input
            {...props}
            className="input w-full min-w-0"
            type={type}
            step={type === "number" ? "any" : undefined}
          />
        )}
        <div
          data-field-type={type}
          className="text-field-error min-h-[1lh] ps-[calc(0.75rem+var(--border))] max-sm:data-[field-type=time]:min-h-[2lh]"
        >
          {message && (
            <p id={name + "-error"} role="alert" className="text-error">
              {message}
            </p>
          )}
        </div>
      </div>
    );
  };

  return (
    <form
      className="mx-auto grid w-full max-w-lg gap-5 p-5 sm:p-8"
      aria-labelledby="event-heading"
      noValidate
      onSubmit={handleSubmit(submitEvent, () => setChecked(false))}
    >
      <header className="flex items-center justify-between">
        <h2 id="event-heading" className="text-2xl font-semibold">
          Add event
        </h2>
        <Link href="/" aria-label="Close" className="btn btn-ghost btn-circle">
          <XMarkIcon aria-hidden="true" className="size-5" />
        </Link>
      </header>
      <p className="text-sm">* Required fields</p>
      {field("title", "Title", "text", true)}
      {field("category", "Category", "select", true)}
      <fieldset className="grid grid-cols-2 gap-4">
        <legend className="mb-1 font-semibold">Prague time</legend>
        {field("startDate", "Start date", "date", true)}
        {field("startTime", "Start time", "time", true)}
        {field("endDate", "End date", "date")}
        {field("endTime", "End time", "time")}
        <p className="col-span-2 text-sm">Leave both end fields blank for a two-hour event.</p>
      </fieldset>
      <fieldset className="grid grid-cols-2 gap-4">
        <legend className="mb-1 font-semibold">Location in Prague</legend>
        {field("latitude", "Latitude", "number", true)}
        {field("longitude", "Longitude", "number", true)}
        <div className="col-span-2">{field("venueName", "Venue")}</div>
      </fieldset>
      {field("description", "Description", "textarea")}
      {field("sourceUrl", "Source link", "url")}
      <p role="status" className="text-sm">
        {checked ? "Event added." : ""}
      </p>
      {submitError && (
        <p role="alert" className="text-sm text-error">
          {submitError}
        </p>
      )}
      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
        Add event
      </button>
    </form>
  );
};
