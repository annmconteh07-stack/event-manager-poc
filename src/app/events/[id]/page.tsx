import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteEvent } from "@/app/actions/events";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { EventRow } from "@/types/event";

export const dynamic = "force-dynamic";

function formatEventDate(value: string | null) {
  if (!value) return null;
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "full",
    }).format(new Date(value + "T12:00:00"));
  } catch {
    return value;
  }
}

function formatCreatedAt(iso: string) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
};

export default async function EventDetailPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { error: queryError } = await searchParams;

  let event: EventRow | null = null;
  let loadError: string | null = null;

  try {
    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("events")
      .select("id,title,notes,event_date,created_at")
      .eq("id", id)
      .maybeSingle();

    if (error) {
      loadError = error.message;
    } else {
      event = (data as EventRow | null) ?? null;
    }
  } catch (e) {
    loadError =
      e instanceof Error ? e.message : "Could not load this event from the database.";
  }

  if (loadError) {
    return (
      <div className="space-y-4">
        <Link
          href="/events"
          className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
        >
          ← All events
        </Link>
        <div
          className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100"
          role="alert"
        >
          {loadError}
        </div>
      </div>
    );
  }

  if (!event) {
    notFound();
  }

  const when = formatEventDate(event.event_date);

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/events"
          className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
        >
          ← All events
        </Link>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {event.title}
        </h1>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-zinc-500 dark:text-zinc-400">
          {when ? <span>{when}</span> : null}
          <span>Saved {formatCreatedAt(event.created_at)}</span>
        </div>
      </div>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Notes
        </h2>
        <p className="mt-3 whitespace-pre-wrap text-zinc-800 dark:text-zinc-200">
          {event.notes?.trim() ? event.notes : "No notes for this event."}
        </p>
      </section>

      {queryError === "delete-failed" ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          Could not delete this event. Try again.
        </p>
      ) : null}

      <form action={deleteEvent} className="flex justify-end">
        <input type="hidden" name="id" value={event.id} />
        <button
          type="submit"
          className="rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 dark:border-red-900 dark:bg-zinc-900 dark:text-red-400 dark:hover:bg-red-950/40"
        >
          Delete event
        </button>
      </form>
    </div>
  );
}
