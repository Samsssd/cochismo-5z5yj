import Link from "next/link";
import { ArrowRight, Play, Star, Sparkles, Check } from "lucide-react";
import { HeroVisual } from "@/components/HeroVisual";
import { FeatureReveal } from "@/components/FeatureReveal";
import { StepsReveal } from "@/components/StepsReveal";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* ── HERO ── */}
      <section
        className="grain relative overflow-hidden"
        style={{ backgroundColor: "var(--color-ink)", color: "var(--color-cream)" }}
      >
        <div
          className="pointer-events-none absolute -right-[20%] -top-[30%] h-[600px] w-[600px] rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--color-coral), transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute -bottom-[20%] -left-[15%] h-[400px] w-[400px] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--color-teal), transparent 70%)",
          }}
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-32">
          <div className="flex flex-col items-start">
            <div
              className="mb-6 inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-4 py-1.5 text-xs font-semibold"
              style={{
                backgroundColor: "color-mix(in srgb, var(--color-coral) 15%, transparent)",
                color: "var(--color-coral-soft)",
                border: "1px solid color-mix(in srgb, var(--color-coral) 30%, transparent)",
              }}
            >
              <Sparkles size={14} />
              Webinaires de formation · Paiement sécurisé
            </div>

            <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-balance lg:text-7xl">
              Vendez vos places de webinaire.
              <br />
              <span style={{ color: "var(--color-coral)" }}>
                Débloquez l&rsquo;accès.
              </span>
            </h1>

            <p
              className="mt-6 max-w-lg text-lg leading-relaxed text-pretty"
              style={{ color: "var(--color-muted-light)" }}
            >
              Cochismo est la plateforme tout-en-un pour les coachs qui
              monétisent leurs formations en ligne. Créez un atelier, encaissez
              le paiement, et laissez le lien visio se dévoiler uniquement après
              règlement.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/auth"
                className="group inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] px-7 py-3.5 text-base font-semibold transition-all hover:scale-[1.03]"
                style={{
                  backgroundColor: "var(--color-coral)",
                  color: "var(--color-cream)",
                }}
              >
                Commencer maintenant
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/workshops"
                className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] px-7 py-3.5 text-base font-semibold transition-all hover:scale-[1.03]"
                style={{
                  backgroundColor: "transparent",
                  color: "var(--color-cream)",
                  border: "1px solid var(--color-border-light)",
                }}
              >
                <Play size={16} fill="currentColor" />
                Voir les ateliers
              </Link>
            </div>

            <div
              className="mt-12 flex items-center gap-6 border-t pt-6"
              style={{ borderColor: "var(--color-border-light)" }}
            >
              <div className="flex items-center gap-1">
                {[0, 1, 2, 3, 4].map((i: number) => (
                  <Star
                    key={i}
                    size={16}
                    fill="var(--color-gold)"
                    style={{ color: "var(--color-gold)" }}
                  />
                ))}
              </div>
              <span
                className="text-sm"
                style={{ color: "var(--color-muted-light)" }}
              >
                Conçu pour les coachs exigeants
              </span>
            </div>
          </div>

          <div className="relative">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section
        className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-10"
        style={{ paddingTop: "var(--space-section-lg)", paddingBottom: "var(--space-section-lg)" }}
      >
        <div className="mb-16 max-w-2xl">
          <span
            className="text-sm font-semibold uppercase tracking-wider"
            style={{ color: "var(--color-coral)" }}
          >
            Pourquoi Cochismo
          </span>
          <h2
            className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-balance lg:text-5xl"
            style={{ color: "var(--color-ink)" }}
          >
            Tout ce qu&rsquo;il faut pour monétiser une formation live.
          </h2>
          <p
            className="mt-4 text-lg leading-relaxed"
            style={{ color: "var(--color-muted)" }}
          >
            De la création de l&rsquo;atelier au déverrouillage du lien visio,
            chaque étape est pensée pour le coach et ses clients.
          </p>
        </div>

        <FeatureReveal />
      </section>

      {/* ── HOW IT WORKS ── */}
      <section
        className="w-full"
        style={{ backgroundColor: "var(--color-cream-warm)" }}
      >
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="mb-16 text-center">
            <span
              className="text-sm font-semibold uppercase tracking-wider"
              style={{ color: "var(--color-teal-deep)" }}
            >
              Comment ça marche
            </span>
            <h2
              className="mx-auto mt-3 max-w-2xl font-display text-4xl font-bold leading-tight tracking-tight text-balance lg:text-5xl"
              style={{ color: "var(--color-ink)" }}
            >
              Trois étapes. Zéro friction.
            </h2>
          </div>

          <StepsReveal />
        </div>
      </section>

      {/* ── CLOSING CTA ── */}
      <section
        className="grain relative overflow-hidden"
        style={{ backgroundColor: "var(--color-ink)", color: "var(--color-cream)" }}
      >
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--color-coral), transparent 65%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-6 py-28 text-center lg:px-10">
          <h2 className="font-display text-4xl font-bold leading-tight tracking-tight text-balance lg:text-6xl">
            Prêt à lancer votre prochain webinaire&nbsp;?
          </h2>
          <p
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-pretty"
            style={{ color: "var(--color-muted-light)" }}
          >
            Créez votre compte en trente secondes. Publiez votre premier atelier.
            Encaissez votre première place. C&rsquo;est tout.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/auth"
              className="group inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] px-8 py-4 text-base font-semibold transition-all hover:scale-[1.03]"
              style={{
                backgroundColor: "var(--color-coral)",
                color: "var(--color-cream)",
              }}
            >
              Créer mon compte
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/workshops"
              className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] px-8 py-4 text-base font-semibold transition-all hover:scale-[1.03]"
              style={{
                backgroundColor: "transparent",
                color: "var(--color-cream)",
                border: "1px solid var(--color-border-light)",
              }}
            >
              Explorer le catalogue
            </Link>
          </div>

          <div
            className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t pt-8 text-sm"
            style={{ borderColor: "var(--color-border-light)" }}
          >
            {[
              "Inscription gratuite",
              "Paiement via Stripe",
              "Accès visio sécurisé",
            ].map((item: string) => (
              <span
                key={item}
                className="inline-flex items-center gap-2"
                style={{ color: "var(--color-muted-light)" }}
              >
                <Check size={16} style={{ color: "var(--color-teal)" }} />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
