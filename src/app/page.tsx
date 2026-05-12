import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Plan events in one place
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          Log titles, notes, and optional dates. Everything stays in Postgres via
          Supabase so a refresh does not wipe your list.
        </p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        <li>
          <Link
            href="/events"
            className="flex flex-col rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-colors hover:border-emerald-300 hover:bg-emerald-50/50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/30"
          >
            <span className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
              Browse
            </span>
            <span className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              All events
            </span>
            <span className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              See everything you have saved.
            </span>
          </Link>
        </li>
        <li>
          <Link
            href="/events/new"
            className="flex flex-col rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-colors hover:border-emerald-300 hover:bg-emerald-50/50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/30"
          >
            <span className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
              Add
            </span>
            <span className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              New event
            </span>
            <span className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Title, notes, optional date.
            </span>
          </Link>
        </li>
      </ul>
    </div>
  );
}
