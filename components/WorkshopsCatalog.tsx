"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Ticket, Users } from "lucide-react";
import { WorkshopsRow } from "@/lib/supabase/tables";

type CatalogWorkshop = Pick<
  WorkshopsRow,
  "id" | "title" | "description" | "event_date" | "price_cents" | "max_seats"
>;

type WorkshopsCatalogProps = {
  workshops: CatalogWorkshop[];
};

function formatPrice(cents: number | null): string {
  if (cents == null) return "Gratuit";
  const euros = cents / 100;
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: euros % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(euros);
}

function formatDate(iso: string | null): string {
  if (!iso) return "Date à confirmer";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Date à confirmer";
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function WorkshopsCatalog({ workshops }: WorkshopsCatalogProps) {
  if (workshops.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-5 rounded-[var(--radius-lg)] px-6 py-24 text-center"
        style={{
          backgroundColor: "var(--color-cream-warm)",
          border: "1px solid var(--color-border)",
        }}
      >
        <div
          className="flex h-14 w-14 items-center justify-center rounded-full"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--color-coral) 12%, transparent)",
            color: "var(--color-coral)",
          }}
        >
          <CalendarDays size={26} />
        </div>
        <h2
          className="font-display text-2xl font-semibold tracking-tight"
          style={{ color: "var(--color-ink)" }}
        >
          Aucun atelier programmé pour le moment
        </h2>
        <p
          className="max-w-md text-base leading-relaxed"
          style={{ color: "var(--color-muted)" }}
        >
          Les coachs préparent leurs prochaines formations. Revenez bientôt
          pour réserver votre place — ou créez votre propre webinaire si vous
          êtes coach.
        </p>
        <Link
          href="/auth"
          className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-5 py-2.5 text-sm font-semibold transition-transform hover:scale-[1.02]"
          style={{
            backgroundColor: "var(--color-ink)",
            color: "var(--color-cream)",
          }}
        >
          Devenir coach
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } },
      }}
    >
      {workshops.map((w: CatalogWorkshop, i: number) => (
        <motion.article
          key={w.id}
          variants={{
            hidden: { opacity: 0, y: 24 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="group relative flex flex-col overflow-hidden rounded-[var(--radius-lg)]"
          style={{
            backgroundColor: "var(--color-cream-warm)",
            border: "1px solid var(--color-border)",
            boxShadow: "var(--shadow-soft)",
          }}
        >
          <div
            className="relative flex items-center justify-between px-6 pt-6 pb-5"
            style={{
              borderBottom: "1px solid var(--color-border)",
              background:
                "linear-gradient(135deg, color-mix(in srgb, var(--color-ink) 92%, var(--color-coral)), var(--color-ink))",
              color: "var(--color-cream)",
            }}
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider opacity-80">
              <Ticket size={14} />
              Atelier
            </div>
            <div
              className="font-display text-xl font-bold"
              style={{ color: "var(--color-coral-soft)" }}
            >
              {formatPrice(w.price_cents)}
            </div>
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, var(--color-coral), transparent)",
                opacity: 0.6,
              }}
            />
          </div>

          <div className="flex flex-1 flex-col gap-4 px-6 py-6">
            <h3
              className="font-display text-2xl font-bold leading-tight tracking-tight"
              style={{ color: "var(--color-ink)" }}
            >
              {w.title}
            </h3>

            <p
              className="line-clamp-3 text-sm leading-relaxed"
              style={{ color: "var(--color-muted)" }}
            >
              {w.description ?? "Aucune description fournie pour cet atelier."}
            </p>

            <div className="mt-auto flex flex-col gap-3 pt-4">
              <div
                className="flex items-center gap-2 text-sm font-medium"
                style={{ color: "var(--color-ink-soft)" }}
              >
                <CalendarDays size={16} style={{ color: "var(--color-teal)" }} />
                <span className="capitalize">{formatDate(w.event_date)}</span>
              </div>

              <div
                className="flex items-center gap-2 text-sm"
                style={{ color: "var(--color-muted)" }}
              >
                <Users size={16} style={{ color: "var(--color-teal)" }} />
                <span>
                  {w.max_seats != null
                    ? `${w.max_seats} places disponibles`
                    : "Places illimitées"}
                </span>
              </div>

              <Link
                href={`/workshops/${w.id}`}
                className="mt-2 inline-flex items-center justify-between gap-2 rounded-[var(--radius-pill)] px-5 py-3 text-sm font-semibold transition-all group-hover:gap-3"
                style={{
                  backgroundColor: "var(--color-coral)",
                  color: "var(--color-cream)",
                }}
              >
                Réserver ma place
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <span
            className="pointer-events-none absolute right-4 top-4 font-display text-xs font-bold tabular-nums opacity-30"
            style={{ color: "var(--color-cream)" }}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
        </motion.article>
      ))}
    </motion.div>
  );
}
