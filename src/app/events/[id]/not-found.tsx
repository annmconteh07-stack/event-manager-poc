import Link from "next/link";

export default function EventNotFound() {
  return (
    <div className="space-y-4 text-center py-12">
      <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
        Event not found
      </h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        It may have been deleted or the link is wrong.
      </p>
      <Link
        href="/events"
        className="inline-flex text-sm font-medium text-emerald-700 underline dark:text-emerald-400"
      >
        Back to events
      </Link>
    </div>
  );
}
