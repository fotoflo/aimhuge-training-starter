"use server";

/**
 * Server Actions for the `notes` demo table. RLS ensures a user only ever sees
 * or mutates their own rows — we never filter by user_id here, the database
 * does it. Read supabase/migrations to see the policy.
 */
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function addNote(formData: FormData) {
  const body = String(formData.get("body") ?? "").trim();
  if (!body) return;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  await supabase.from("notes").insert({ body, user_id: user.id });
  revalidatePath("/dashboard");
}

export async function deleteNote(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  await supabase.from("notes").delete().eq("id", id);
  revalidatePath("/dashboard");
}
