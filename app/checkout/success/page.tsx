import Link from "next/link";
import { revalidatePath } from "next/cache";
import type { ReactNode } from "react";
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  ArrowRight,
  Video,
} from "lucide-react";
import { getCheckoutStatus } from "@/lib/payments/checkout";
import { createClient } from "@/lib/supabase/server";
import { TABLES } from "@/lib/supabase/tables";
import { VideoLinkReveal } from "@/components/VideoLinkReveal";

function formatPrice(cents: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function CheckoutShell({ children }: { children: ReactNode }) {
  return (
    <section
      className="grain relative flex min-h-[80vh] items-center justify-center overflow-hidden px-6 py-20"
      style={{ backgroundColor: "var(--color-ink)", color: "var(--color-cream)" }}
    >
      <div
        className="pointer-events-none absolute -right-[20%] -top-[30%] h-[500px] w-[500px] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-coral), transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-[20%] -left-[15%] h-[400px] w-[400px] rounded-full opacity-15 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-teal), transparent 70%)" }}
      />
      <div className="relative z-10 mx-auto w-full max-w-2xl">{children}</div>
    </section>
  );
}

function IconBadge({
  children,
  tone,
}: {
  children: ReactNode;
  tone: "coral" | "teal" | "gold";
}) {
  const colorMap: Record<
    "coral" | "teal" | "gold",
    { bg: string; border: string; color: string }
  > = {
    coral: {
      bg: "color-mix(in srgb, var(--color-coral) 15%, transparent)",
      border: "color-mix(in srgb, var(--color-coral) 30%, transparent)",
      color: "var(--color-coral)",
    },
    teal: {
      bg: "color-mix(in srgb, var(--color-teal) 15%, transparent)",
      border: "color-mix(in srgb, var(--color-teal) 30%, transparent)",
      color: "var(--color-teal)",
    },
    gold: {
      bg: "color-mix(in srgb, var(--color-gold) 15%, transparent)",
      border: "color-mix(in srgb, var(--color-gold) 30%, transparent)",
      color: "var(--color-gold)",
    },
  };
  const c = colorMap[tone];
  return (
    <div
      className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-[var(--radius-lg)]"
      style={{ backgroundColor: c.bg, border: `1px solid ${c.border}` }}
    >
      <div style={{ color: c.color }}>{children}</div>
    </div>
  );
}

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;

  // ── No session_id ──
  if (!session_id) {
    return (
      <CheckoutShell>
        <div className="text-center">
          <IconBadge tone="coral">
            <AlertCircle size={28} />
          </IconBadge>
          <h1 className="font-display text-3xl font-bold tracking-tight lg:text-4xl">
            Session introuvable
          </h1>
          <p
            className="mt-4 text-base leading-relaxed"
            style={{ color: "var(--color-muted-light)" }}
          >
            Aucune session de paiement correspondante n&rsquo;a été trouvée.
            Veuillez vérifier votre lien de retour ou contacter
            l&rsquo;organisateur.
          </p>
          <Link
            href="/workshops"
            className="mt-8 inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-6 py-3 text-sm font-semibold transition hover:opacity-90"
            style={{
              backgroundColor: "var(--color-coral)",
              color: "var(--color-cream)",
            }}
          >
            Voir les ateliers
            <ArrowRight size={16} />
          </Link>
        </div>
      </CheckoutShell>
    );
  }

  const result = await getCheckoutStatus(session_id);

  // ── Proxy hiccup — verification in progress ──
  if (!result.ok) {
    return (
      <CheckoutShell>
        <div className="text-center">
          <IconBadge tone="gold">
            <Clock size={28} />
          </IconBadge>
          <h1 className="font-display text-3xl font-bold tracking-tight lg:text-4xl">
            Vérification en cours
          </h1>
          <p
            className="mt-4 text-base leading-relaxed"
            style={{ color: "var(--color-muted-light)" }}
          >
            Nous vérifions actuellement votre paiement auprès de notre
            prestataire. Cette étape peut prendre quelques instants.
            Rafraîchissez la page dans un instant.
          </p>
          <Link
            href={`/checkout/success?session_id=${session_id}`}
            className="mt-8 inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-6 py-3 text-sm font-semibold transition hover:opacity-90"
            style={{
              backgroundColor: "var(--color-gold)",
              color: "var(--color-ink)",
            }}
          >
            Rafraîchir la page
            <ArrowRight size={16} />
          </Link>
        </div>
      </CheckoutShell>
    );
  }

  // ── Not paid — access blocked ──
  if (!result.paid) {
    return (
      <CheckoutShell>
        <div className="text-center">
          <IconBadge tone="coral">
            <AlertCircle size={28} />
          </IconBadge>
          <h1 className="font-display text-3xl font-bold tracking-tight lg:text-4xl">
            Paiement non finalisé
          </h1>
          <p
            className="mt-4 text-base leading-relaxed"
            style={{ color: "var(--color-muted-light)" }}
          >
            Votre paiement n&rsquo;a pas pu être finalisé. Le lien de
            visioconférence reste inaccessible tant que le règlement
            n&rsquo;est pas confirmé. Vous pouvez réessayer depuis la page de
            l&rsquo;atelier.
          </p>
          <Link
            href="/workshops"
            className="mt-8 inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-6 py-3 text-sm font-semibold transition hover:opacity-90"
            style={{
              backgroundColor: "var(--color-coral)",
              color: "var(--color-cream)",
            }}
          >
            Retour aux ateliers
            <ArrowRight size={16} />
          </Link>
        </div>
      </CheckoutShell>
    );
  }

  // ── Paid — find registration by stripe_session_id ──
  const supabase = await createClient();
  const { data: registration } = await supabase
    .from(TABLES.registrations)
    .select("*")
    .eq("stripe_session_id", session_id)
    .maybeSingle();

  if (!registration) {
    return (
      <CheckoutShell>
        <div className="text-center">
          <IconBadge tone="coral">
            <AlertCircle size={28} />
          </IconBadge>
          <h1 className="font-display text-3xl font-bold tracking-tight lg:text-4xl">
            Inscription introuvable
          </h1>
          <p
            className="mt-4 text-base leading-relaxed"
            style={{ color: "var(--color-muted-light)" }}
          >
            Votre paiement a bien été reçu, mais nous n&rsquo;avons pas pu
            retrouver votre inscription associée. Contactez
            l&rsquo;organisateur pour obtenir votre lien d&rsquo;accès.
          </p>
          <Link
            href="/workshops"
            className="mt-8 inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-6 py-3 text-sm font-semibold transition hover:opacity-90"
            style={{
              backgroundColor: "var(--color-coral)",
              color: "var(--color-cream)",
            }}
          >
            Voir les ateliers
            <ArrowRight size={16} />
          </Link>
        </div>
      </CheckoutShell>
    );
  }

  // ── Idempotent flip to 'paid' ──
  if (registration.payment_status !== "paid") {
    await supabase
      .from(TABLES.registrations)
      .update({ payment_status: "paid" })
      .eq("id", registration.id);
    revalidatePath("/dashboard/registrations");
  }

  // ── Fetch the linked workshop ──
  if (registration.workshop_id == null) {
    return (
      <CheckoutShell>
        <div className="text-center">
          <IconBadge tone="coral">
            <AlertCircle size={28} />
          </IconBadge>
          <h1 className="font-display text-3xl font-bold tracking-tight lg:text-4xl">
            Atelier introuvable
          </h1>
          <p
            className="mt-4 text-base leading-relaxed"
            style={{ color: "var(--color-muted-light)" }}
          >
            Votre paiement est confirmé, mais l&rsquo;atelier associé
            n&rsquo;est plus disponible. Contactez l&rsquo;organisateur pour
            plus d&rsquo;informations.
          </p>
          <Link
            href="/workshops"
            className="mt-8 inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-6 py-3 text-sm font-semibold transition hover:opacity-90"
            style={{
              backgroundColor: "var(--color-coral)",
              color: "var(--color-cream)",
            }}
          >
            Voir les ateliers
            <ArrowRight size={16} />
          </Link>
        </div>
      </CheckoutShell>
    );
  }

  const { data: workshop } = await supabase
    .from(TABLES.workshops)
    .select("*")
    .eq("id", registration.workshop_id)
    .maybeSingle();

  if (!workshop) {
    return (
      <CheckoutShell>
        <div className="text-center">
          <IconBadge tone="coral">
            <AlertCircle size={28} />
          </IconBadge>
          <h1 className="font-display text-3xl font-bold tracking-tight lg:text-4xl">
            Atelier introuvable
          </h1>
          <p
            className="mt-4 text-base leading-relaxed"
            style={{ color: "var(--color-muted-light)" }}
          >
            Votre paiement est confirmé, mais l&rsquo;atelier associé
            n&rsquo;est plus disponible. Contactez l&rsquo;organisateur pour
            plus d&rsquo;informations.
          </p>
          <Link
            href="/workshops"
            className="mt-8 inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-6 py-3 text-sm font-semibold transition hover:opacity-90"
            style={{
              backgroundColor: "var(--color-coral)",
              color: "var(--color-cream)",
            }}
          >
            Voir les ateliers
            <ArrowRight size={16} />
          </Link>
        </div>
      </CheckoutShell>
    );
  }

  // ── Video link not yet configured ──
  if (!workshop.video_link) {
    return (
      <CheckoutShell>
        <div className="text-center">
          <IconBadge tone="gold">
            <Video size={28} />
          </IconBadge>
          <h1 className="font-display text-3xl font-bold tracking-tight lg:text-4xl">
            Lien visio en préparation
          </h1>
          <p
            className="mt-4 text-base leading-relaxed"
            style={{ color: "var(--color-muted-light)" }}
          >
            Votre paiement est confirmé ! Le lien de visioconférence
            n&rsquo;est pas encore configuré par l&rsquo;organisateur. Vous le
            recevrez automatiquement dès qu&rsquo;il sera disponible.
          </p>
          <Link
            href="/workshops"
            className="mt-8 inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-6 py-3 text-sm font-semibold transition hover:opacity-90"
            style={{
              backgroundColor: "var(--color-coral)",
              color: "var(--color-cream)",
            }}
          >
            Retour aux ateliers
            <ArrowRight size={16} />
          </Link>
        </div>
      </CheckoutShell>
    );
  }

  // ── Success — video link unlocked ──
  const workshopTitle = workshop.title ?? "Atelier de formation";
  const eventDateLabel = workshop.event_date
    ? formatDate(workshop.event_date)
    : "Date à confirmer";
  const priceLabel =
    registration.amount_total != null
      ? formatPrice(registration.amount_total)
      : workshop.price_cents != null
        ? formatPrice(workshop.price_cents)
        : "";
  const fullName = registration.full_name ?? "";

  return (
    <section
      className="grain relative overflow-hidden"
      style={{ backgroundColor: "var(--color-ink)", color: "var(--color-cream)" }}
    >
      <div
        className="pointer-events-none absolute -right-[20%] -top-[30%] h-[600px] w-[600px] rounded-full opacity-25 blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--color-coral), transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-[20%] -left-[15%] h-[400px] w-[400px] rounded-full opacity-15 blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--color-teal), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6 py-20 lg:py-28">
        {/* Success badge */}
        <div className="flex flex-col items-center text-center">
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-4 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--color-teal) 15%, transparent)",
              color: "var(--color-teal)",
              border:
                "1px solid color-mix(in srgb, var(--color-teal) 30%, transparent)",
            }}
          >
            <CheckCircle2 size={14} />
            Paiement confirmé
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-balance lg:text-5xl">
            Votre accès est{" "}
            <span style={{ color: "var(--color-coral)" }}>débloqué</span>
          </h1>

          <p
            className="mt-5 max-w-xl text-lg leading-relaxed text-pretty"
            style={{ color: "var(--color-muted-light)" }}
          >
            Merci{fullName ? " " : ""}
            {fullName ? (
              <span style={{ color: "var(--color-cream)" }}>{fullName}</span>
            ) : null}{" "}
            ! Votre règlement a été reçu avec succès. Le lien secret de la
            visioconférence est maintenant accessible ci-dessous.
          </p>
        </div>

        {/* Video link reveal */}
        <div className="mt-12">
          <VideoLinkReveal
            videoLink={workshop.video_link}
            workshopTitle={workshopTitle}
            eventDate={eventDateLabel}
            priceLabel={priceLabel}
            fullName={fullName}
          />
        </div>

        {/* Footer actions */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <p className="text-sm" style={{ color: "var(--color-muted-light)" }}>
            Conservez ce lien précieusement — il vous donne accès à la session
            en direct.
          </p>
          <Link
            href="/workshops"
            className="inline-flex items-center gap-2 text-sm font-semibold transition hover:opacity-80"
            style={{ color: "var(--color-cream)" }}
          >
            <span
              style={{ borderBottom: "1px solid var(--color-border-light)" }}
            >
              Découvrir d&rsquo;autres ateliers
            </span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
