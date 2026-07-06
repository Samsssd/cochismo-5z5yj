"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createCheckoutSession } from "@/lib/payments/checkout";
import { registrationCreateSchema } from "@/lib/schemas/registration";
import { TABLES, RegistrationsRow } from "@/lib/supabase/tables";

export type CheckoutState = {
  url: string | null;
  error: string | null;
  data: RegistrationsRow | null;
};

export async function createRegistrationCheckout(
  _prevState: CheckoutState | null,
  formData: FormData,
): Promise<CheckoutState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      url: null,
      error: "Vous devez être connecté pour vous inscrire à un atelier.",
      data: null,
    };
  }

  const raw = {
    workshop_id: String(formData.get("workshop_id") ?? ""),
    full_name: String(formData.get("full_name") ?? ""),
    email: String(formData.get("email") ?? ""),
  };

  const parsed = registrationCreateSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      url: null,
      error: parsed.error.issues.map((i) => i.message).join(", "),
      data: null,
    };
  }

  const { workshop_id, full_name, email } = parsed.data;

  const { data: workshop, error: workshopError } = await supabase
    .from(TABLES.workshops)
    .select("*")
    .eq("id", workshop_id)
    .single();

  if (workshopError || !workshop) {
    return {
      url: null,
      error: "Atelier introuvable.",
      data: null,
    };
  }

  const { data: registration, error: regError } = await supabase
    .from(TABLES.registrations)
    .insert({
      user_id: user.id,
      workshop_id,
      full_name,
      email,
      payment_status: "pending",
      stripe_session_id: null,
      amount_total: workshop.price_cents,
    })
    .select()
    .single();

  if (regError || !registration) {
    return {
      url: null,
      error: "Impossible de créer l'inscription.",
      data: null,
    };
  }

  const origin = String(formData.get("origin") ?? "");

  const result = await createCheckoutSession({
    items: [
      {
        name: workshop.title,
        amount: workshop.price_cents,
        quantity: 1,
        currency: "eur",
      },
    ],
    mode: "payment",
    origin,
    successPath: "/checkout/success",
    cancelPath: "/checkout/cancel",
    customerEmail: email,
    metadata: {
      registrationId: registration.id,
      workshopId: workshop_id,
    },
  });

  if (!result.ok) {
    return {
      url: null,
      error: result.error,
      data: null,
    };
  }

  await supabase
    .from(TABLES.registrations)
    .update({ stripe_session_id: result.sessionId })
    .eq("id", registration.id);

  revalidatePath("/workshops");

  return {
    url: result.url,
    error: null,
    data: registration,
  };
}
