import Link from "next/link";
import { EventForm } from "@/components/EventForm";

type Props = {
  searchParams: Promise<{ error?: string }>;
};

export default async function NewEventPage({ searchParams }: Props) {
  const { error } = await searchParams;

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/events"
          className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
        >
          ← Back to events
        </Link>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Create event
        </h1>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">
          Required field: title. Notes and date are optional.
        </p>
      </div>
      <EventForm errorCode={error ?? null} />
    </div>
  );
}
