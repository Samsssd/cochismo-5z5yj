"use client";

import { useActionState, useEffect, useState } from "react";
import { Lock, Loader2, ShieldCheck } from "lucide-react";
import { createRegistrationCheckout } from "@/app/actions/checkout";
import { WorkshopsRow } from "@/lib/supabase/tables";

export function RegistrationForm({
  workshop,
  userEmail,
}: {
  workshop: WorkshopsRow;
  userEmail: string;
}) {
  const [state, formAction, pending] = useActionState(
    createRegistrationCheckout,
    null,
  );
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  useEffect(() => {
    if (state && "url" in state && state.url) {
      window.location.href = state.url;
    }
  }, [state]);

  const priceEuros = (workshop.price_cents / 100)
    .toFixed(2)
    .replace(".", ",");

  return (
    <div
      className="rounded-[var(--radius-lg)] p-8"
      style={{
        backgroundColor: "var(--color-cream-warm)",
        border: "1px solid var(--color-border)",
        boxShadow: "var(--shadow-soft)",
      }}
    >
      <div className="mb-6 flex items-center justify-between">
        <h3
          className="font-display text-2xl font-bold tracking-tight"
          style={{ color: "var(--color-ink)" }}
        >
          Inscription
        </h3>
        <span
          className="font-display text-3xl font-bold"
          style={{ color: "var(--color-coral)" }}
        >
          {priceEuros}€
        </span>
      </div>

      <form action={formAction} className="flex flex-col gap-5">
        <input type="hidden" name="workshop_id" value={workshop.id} />
        <input type="hidden" name="origin" value={origin} />

        <div className="flex flex-col gap-2">
          <label
            htmlFor="reg-full-name"
            className="text-sm font-medium"
            style={{ color: "var(--color-ink)" }}
          >
            Nom complet
          </label>
          <input
            id="reg-full-name"
            name="full_name"
            type="text"
            required
            placeholder="Votre nom et prénom"
            className="rounded-[var(--radius-sm)] px-4 py-3 text-sm outline-none transition-all focus:ring-2"
            style={{
              backgroundColor: "var(--color-cream)",
              border: "1px solid var(--color-border)",
              color: "var(--color-ink)",
            }}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="reg-email"
            className="text-sm font-medium"
            style={{ color: "var(--color-ink)" }}
          >
            Email
          </label>
          <input
            id="reg-email"
            name="email"
            type="email"
            required
            defaultValue={userEmail}
            placeholder="vous@exemple.com"
            className="rounded-[var(--radius-sm)] px-4 py-3 text-sm outline-none transition-all focus:ring-2"
            style={{
              backgroundColor: "var(--color-cream)",
              border: "1px solid var(--color-border)",
              color: "var(--color-ink)",
            }}
          />
        </div>

        {state && "error" in state && state.error && (
          <div
            className="rounded-[var(--radius-sm)] px-4 py-3 text-sm"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--color-coral) 12%, transparent)",
              border:
                "1px solid color-mix(in srgb, var(--color-coral) 25%, transparent)",
              color: "var(--color-coral-deep)",
            }}
          >
            {state.error}
          </div>
        )}

        <button
          type="submit"
          disabled={pending}
          className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] px-6 py-3.5 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-50"
          style={{
            backgroundColor: "var(--color-coral)",
            color: "var(--color-cream)",
            boxShadow: "var(--shadow-glow)",
          }}
        >
          {pending ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Redirection vers le paiement...
            </>
          ) : (
            <>
              <Lock size={16} />
              Valider l&rsquo;inscription
            </>
          )}
        </button>
      </form>

      <div className="mt-5 flex items-center gap-2">
        <ShieldCheck size={16} style={{ color: "var(--color-teal)" }} />
        <p className="text-xs" style={{ color: "var(--color-muted)" }}>
          Paiement sécurisé via Stripe · Lien visio débloqué après règlement
        </p>
      </div>
    </div>
  );
}
