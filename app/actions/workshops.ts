"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { TABLES, WorkshopsRow } from "@/lib/supabase/tables";
import {
  workshopCreateSchema,
  workshopUpdateSchema,
  WorkshopCreate,
  WorkshopUpdate,
} from "@/lib/schemas/workshop";

export type WorkshopActionResult =
  | { data: WorkshopsRow; error: null }
  | { data: null; error: string };

export type WorkshopDeleteResult =
  | { data: { id: string }; error: null }
  | { data: null; error: string };

export async function createWorkshop(
  input: WorkshopCreate
): Promise<WorkshopActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { data: null, error: "Vous devez être connecté pour créer un atelier." };
  }

  const parsed = workshopCreateSchema.safeParse(input);
  if (!parsed.success) {
    return {
      data: null,
      error: parsed.error.issues.map((i) => i.message).join(", "),
    };
  }

  const { data, error } = await supabase
    .from(TABLES.workshops)
    .insert({
      user_id: user.id,
      title: parsed.data.title,
      description: parsed.data.description ?? null,
      event_date: parsed.data.event_date,
      price_cents: parsed.data.price_cents,
      video_link: parsed.data.video_link,
      max_seats: parsed.data.max_seats ?? null,
    })
    .select()
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/workshops");
  return { data, error: null };
}

export async function updateWorkshop(
  id: string,
  input: WorkshopUpdate
): Promise<WorkshopActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { data: null, error: "Vous devez être connecté pour modifier un atelier." };
  }

  const parsed = workshopUpdateSchema.safeParse(input);
  if (!parsed.success) {
    return {
      data: null,
      error: parsed.error.issues.map((i) => i.message).join(", "),
    };
  }

  const { data, error } = await supabase
    .from(TABLES.workshops)
    .update({
      title: parsed.data.title,
      description: parsed.data.description ?? null,
      event_date: parsed.data.event_date,
      price_cents: parsed.data.price_cents,
      video_link: parsed.data.video_link,
      max_seats: parsed.data.max_seats ?? null,
    })
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/workshops");
  revalidatePath(`/workshops/${id}`);
  return { data, error: null };
}

export async function deleteWorkshop(
  id: string
): Promise<WorkshopDeleteResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { data: null, error: "Vous devez être connecté pour supprimer un atelier." };
  }

  const { error } = await supabase
    .from(TABLES.workshops)
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    return { data: null, error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/workshops");
  return { data: { id }, error: null };
}
