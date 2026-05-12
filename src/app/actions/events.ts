"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function createEvent(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();
  const rawDate = formData.get("event_date");
  const event_date =
    typeof rawDate === "string" && rawDate.length > 0 ? rawDate : null;

  if (!title) {
    redirect("/events/new?error=missing-title");
  }

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("events")
    .insert({
      title,
      notes,
      event_date,
    })
    .select("id")
    .single();

  if (error || !data) {
    redirect("/events/new?error=save-failed");
  }

  revalidatePath("/events");
  redirect(`/events/${data.id}`);
}

export async function deleteEvent(formData: FormData) {
  const id = String(formData.get("id") ?? "").trim();
  if (!id) {
    redirect("/events");
  }

  const supabase = createSupabaseServerClient();
  const { error } = await supabase.from("events").delete().eq("id", id);

  if (error) {
    redirect(`/events/${id}?error=delete-failed`);
  }

  revalidatePath("/events");
  redirect("/events");
}
