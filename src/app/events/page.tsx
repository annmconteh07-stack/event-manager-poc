import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { EventRow } from "@/types/event";

export const dynamic = "force-dynamic";

function formatEventDate(value: string | null) {
  if (!value) return null;
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
    }).format(new Date(value + "T12:00:00"));
  } catch {
    return value;
  }
}

export default async function EventsPage() {
  let events: EventRow[] = [];
  let loadError: string | null = null;

  try {
    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("events")
      .select("id,title,notes,event_date,created_at")
      .order("created_at", { ascending: false });

    if (error) {
      loadError = error.message;
    } else {
      events = (data ?? []) as EventRow[];
    }
  } catch (e) {
    loadError =
      e instanceof Error ? e.message : "Could not load events from the database.";
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Events
          </h1>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">
            Newest first. Open one for full details.
          </p>
        </div>
        <Link
          href="/events/new"
          className="inline-flex h-10 items-center rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
        >
          Create event
        </Link>
      </div>

      {loadError ? (
        <div
          className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100"
          role="alert"
        >
          {loadError}
        </div>
      ) : null}

      {!loadError && events.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50 px-6 py-12 text-center dark:border-zinc-700 dark:bg-zinc-900/50">
          <p className="text-zinc-600 dark:text-zinc-400">
            No events yet.{" "}
            <Link href="/events/new" className="font-medium text-emerald-700 underline dark:text-emerald-400">
              Create your first
            </Link>
            .
          </p>
        </div>
      ) : !loadError ? (
        <ul className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
          {events.map((event) => {
            const when = formatEventDate(event.event_date);
            return (
              <li key={event.id}>
                <Link
                  href={`/events/${event.id}`}
                  className="block px-5 py-4 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/60"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">
                      {event.title}
                    </span>
                    {when ? (
                      <span className="text-sm text-zinc-500 dark:text-zinc-400">{when}</span>
                    ) : null}
                  </div>
                  {event.notes ? (
                    <p className="mt-1 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
                      {event.notes}
                    </p>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
