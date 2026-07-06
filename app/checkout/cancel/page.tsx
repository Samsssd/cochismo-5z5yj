import Link from "next/link";
import { X, RotateCcw, ArrowRight, ShieldAlert } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { createClient } from "@/lib/supabase/server";

export default async function CheckoutCancelPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const userEmail = user?.email ?? null;

  return (
    <div className="flex min-h-screen flex-col">
      <Header user={user ? { email: userEmail } : null} />
      <main className="flex flex-1 items-center justify-center px-6 py-24">
        <div className="mx-auto w-full max-w-xl">
          <div
            className="relative overflow-hidden rounded-[var(--radius-lg)] p-10 text-center shadow-[var(--shadow-lift)]"
            style={{
              backgroundColor: "var(--color-cream)",
              border: "1px solid var(--color-border)",
            }}
          >
            <div
              className="pointer-events-none absolute -right-[20%] -top-[30%] h-[400px] w-[400px] rounded-full opacity-15 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, var(--color-coral), transparent 70%)",
              }}
            />

            <div className="relative flex flex-col items-center">
              <div
                className="mb-6 flex h-20 w-20 items-center justify-center rounded-full"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--color-coral) 15%, transparent)",
                  border: "1px solid color-mix(in srgb, var(--color-coral) 30%, transparent)",
                }}
              >
                <X
                  size={36}
                  strokeWidth={2.5}
                  style={{ color: "var(--color-coral-deep)" }}
                />
              </div>

              <div
                className="mb-4 inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-4 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--color-coral) 12%, transparent)",
                  color: "var(--color-coral-deep)",
                  border:
                    "1px solid color-mix(in srgb, var(--color-coral) 25%, transparent)",
                }}
              >
                <ShieldAlert size={14} />
                Paiement annulé
              </div>

              <h1
                className="font-display text-4xl font-bold leading-tight tracking-tight text-balance"
                style={{ color: "var(--color-ink)" }}
              >
                Le paiement n&rsquo;a pas abouti
              </h1>

              <p
                className="mt-4 max-w-md text-base leading-relaxed text-pretty"
                style={{ color: "var(--color-muted)" }}
              >
                Votre inscription n&rsquo;a pas été finalisée. Aucun accès à la
                visioconférence ne vous a été délivré — le lien secret reste
                verrouillé tant que le règlement n&rsquo;est pas confirmé.
              </p>

              <div
                className="mt-6 flex items-center gap-2 rounded-[var(--radius-sm)] px-4 py-3 text-sm"
                style={{
                  backgroundColor: "color-mix(in srgb, var(--color-ink) 4%, transparent)",
                  color: "var(--color-muted)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <span
                  className="inline-block h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: "var(--color-coral-deep)" }}
                />
                Lien visio bloqué · Accès non débloqué
              </div>

              <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
                <Link
                  href="/workshops"
                  className="group inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] px-6 py-3 text-sm font-semibold transition-colors"
                  style={{
                    backgroundColor: "var(--color-ink)",
                    color: "var(--color-cream)",
                  }}
                >
                  <RotateCcw size={16} />
                  Réessayer l&rsquo;inscription
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>

                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] px-6 py-3 text-sm font-semibold transition-colors"
                  style={{
                    backgroundColor: "transparent",
                    color: "var(--color-ink)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  Retour à l&rsquo;accueil
                </Link>
              </div>

              <p
                className="mt-6 text-xs leading-relaxed"
                style={{ color: "var(--color-muted-light)" }}
              >
                Besoin d&rsquo;aide ? Le paiement peut être réouvert à tout moment
                depuis la page de l&rsquo;atelier — aucune donnée n&rsquo;a été
                conservée pour cette tentative.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
