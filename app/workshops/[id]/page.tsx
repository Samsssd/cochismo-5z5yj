import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Users,
  Clock,
  Lock,
  ArrowRight,
  Video,
  Sparkles,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { TABLES } from "@/lib/supabase/tables";
import { RegistrationForm } from "@/components/RegistrationForm";

export default async function WorkshopDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: workshop } = await supabase
    .from(TABLES.workshops)
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!workshop) {
    notFound();
  }

  const { data: { user } } = await supabase.auth.getUser();

  const eventDate = new Date(workshop.event_date);
  const formattedDate = eventDate.toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const formattedTime = eventDate.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const priceEuros = (workshop.price_cents / 100)
    .toFixed(2)
    .replace(".", ",");

  const redirectBack = `/workshops/${id}`;

  const features: Array<{
    icon: typeof Video;
    title: string;
    text: string;
  }> = [
    {
      icon: Video,
      title: "Webinaire en direct",
      text: "Connectez-vous au lien visio sécurisé, révélé uniquement après votre inscription et votre paiement.",
    },
    {
      icon: Users,
      title: "Places limitées",
      text:
        workshop.max_seats != null
          ? `${workshop.max_seats} places disponibles pour garantir un format interactif et personnalisé.`
          : "Format interactif pour favoriser les échanges et les apprentissages.",
    },
    {
      icon: Clock,
      title: "Session en direct",
      text: `Le live a lieu le ${formattedDate} à ${formattedTime}. Arrivez à l'heure pour ne rien manquer.`,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Back bar */}
      <div className="mx-auto w-full max-w-7xl px-6 pt-8 lg:px-10">
        <Link
          href="/workshops"
          className="inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-60"
          style={{ color: "var(--color-muted)" }}
        >
          <ArrowLeft size={16} />
          Retour aux ateliers
        </Link>
      </div>

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{
          backgroundColor: "var(--color-ink)",
          color: "var(--color-cream)",
        }}
      >
        <div
          className="pointer-events-none absolute -right-[15%] -top-[20%] h-[500px] w-[500px] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--color-coral), transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute -bottom-[15%] -left-[10%] h-[400px] w-[400px] rounded-full opacity-15 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--color-teal), transparent 70%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
            {/* Left: title and description */}
            <div className="flex flex-col">
              <div
                className="mb-6 inline-flex w-fit items-center gap-2 rounded-[var(--radius-pill)] px-4 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--color-coral) 15%, transparent)",
                  color: "var(--color-coral-soft)",
                  border:
                    "1px solid color-mix(in srgb, var(--color-coral) 30%, transparent)",
                }}
              >
                <Sparkles size={14} />
                Atelier de formation
              </div>

              <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-balance lg:text-6xl">
                {workshop.title}
              </h1>

              {workshop.description && (
                <p
                  className="mt-6 max-w-xl text-lg leading-relaxed text-pretty"
                  style={{ color: "var(--color-muted-light)" }}
                >
                  {workshop.description}
                </p>
              )}

              {/* Info pills */}
              <div className="mt-8 flex flex-wrap gap-3">
                <div
                  className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] px-4 py-2.5 text-sm font-medium"
                  style={{
                    backgroundColor: "var(--color-ink-elevated)",
                    border: "1px solid var(--color-border-light)",
                  }}
                >
                  <Calendar size={16} style={{ color: "var(--color-coral)" }} />
                  {formattedDate}
                </div>
                <div
                  className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] px-4 py-2.5 text-sm font-medium"
                  style={{
                    backgroundColor: "var(--color-ink-elevated)",
                    border: "1px solid var(--color-border-light)",
                  }}
                >
                  <Clock size={16} style={{ color: "var(--color-teal)" }} />
                  {formattedTime}
                </div>
                {workshop.max_seats != null && (
                  <div
                    className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] px-4 py-2.5 text-sm font-medium"
                    style={{
                      backgroundColor: "var(--color-ink-elevated)",
                      border: "1px solid var(--color-border-light)",
                    }}
                  >
                    <Users size={16} style={{ color: "var(--color-gold)" }} />
                    {workshop.max_seats} places
                  </div>
                )}
              </div>
            </div>

            {/* Right: price card */}
            <div className="flex flex-col justify-center">
              <div
                className="rounded-[var(--radius-lg)] p-8"
                style={{
                  backgroundColor: "var(--color-ink-elevated)",
                  border: "1px solid var(--color-border-light)",
                  boxShadow: "var(--shadow-lift)",
                }}
              >
                <p
                  className="text-sm font-medium uppercase tracking-wider"
                  style={{ color: "var(--color-muted-light)" }}
                >
                  Tarif de l&rsquo;atelier
                </p>
                <div className="mt-3 flex items-baseline gap-1">
                  <span
                    className="font-display text-5xl font-bold"
                    style={{ color: "var(--color-coral)" }}
                  >
                    {priceEuros}
                  </span>
                  <span
                    className="font-display text-2xl font-bold"
                    style={{ color: "var(--color-coral)" }}
                  >
                    €
                  </span>
                </div>
                <p
                  className="mt-2 text-sm"
                  style={{ color: "var(--color-muted-light)" }}
                >
                  Accès au webinaire en direct + lien visio sécurisé
                </p>

                <div
                  className="mt-6 flex items-center gap-3 rounded-[var(--radius-sm)] p-4"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--color-teal) 12%, transparent)",
                    border:
                      "1px solid color-mix(in srgb, var(--color-teal) 25%, transparent)",
                  }}
                >
                  <Video size={20} style={{ color: "var(--color-teal)" }} />
                  <p
                    className="text-sm"
                    style={{ color: "var(--color-cream)" }}
                  >
                    Lien visio débloqué après paiement
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration section */}
      <section className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          {/* Left: what to expect */}
          <div className="flex flex-col">
            <h2
              className="font-display text-3xl font-bold tracking-tight"
              style={{ color: "var(--color-ink)" }}
            >
              Ce que vous allez vivre
            </h2>
            <p
              className="mt-4 text-base leading-relaxed"
              style={{ color: "var(--color-muted)" }}
            >
              {workshop.description
                ? workshop.description
                : "Rejoignez cet atelier en direct pour une session de formation interactive, avec des conseils pratiques et un temps d'échange avec le formateur."}
            </p>

            <div className="mt-8 space-y-4">
              {features.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 rounded-[var(--radius-md)] p-5"
                  style={{
                    backgroundColor: "var(--color-cream-warm)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)]"
                    style={{ backgroundColor: "var(--color-ink)" }}
                  >
                    <item.icon
                      size={18}
                      style={{ color: "var(--color-cream)" }}
                    />
                  </div>
                  <div>
                    <h3
                      className="font-display text-base font-semibold"
                      style={{ color: "var(--color-ink)" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="mt-1 text-sm leading-relaxed"
                      style={{ color: "var(--color-muted)" }}
                    >
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: registration card or auth CTA */}
          <div className="lg:sticky lg:top-8 lg:self-start">
            {user ? (
              <RegistrationForm
                workshop={workshop}
                userEmail={user.email ?? ""}
              />
            ) : (
              <div
                className="rounded-[var(--radius-lg)] p-8"
                style={{
                  backgroundColor: "var(--color-cream-warm)",
                  border: "1px solid var(--color-border)",
                  boxShadow: "var(--shadow-soft)",
                }}
              >
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)]"
                  style={{ backgroundColor: "var(--color-ink)" }}
                >
                  <Lock size={22} style={{ color: "var(--color-cream)" }} />
                </div>
                <h3
                  className="font-display text-2xl font-bold tracking-tight"
                  style={{ color: "var(--color-ink)" }}
                >
                  Connectez-vous pour vous inscrire
                </h3>
                <p
                  className="mt-3 text-sm leading-relaxed"
                  style={{ color: "var(--color-muted)" }}
                >
                  La création d&rsquo;un compte est gratuite et nécessaire pour
                  finaliser votre inscription et accéder au paiement sécurisé.
                  Le lien visio sera débloqué après règlement.
                </p>
                <Link
                  href={`/auth?redirect=${encodeURIComponent(redirectBack)}`}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] px-6 py-3.5 text-sm font-semibold transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: "var(--color-coral)",
                    color: "var(--color-cream)",
                    boxShadow: "var(--shadow-glow)",
                  }}
                >
                  Se connecter ou s&rsquo;inscrire
                  <ArrowRight size={16} />
                </Link>
                <p
                  className="mt-4 text-center text-xs"
                  style={{ color: "var(--color-muted-light)" }}
                >
                  Vous serez redirigé vers cet atelier après connexion
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
