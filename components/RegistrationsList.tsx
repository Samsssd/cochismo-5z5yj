"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  CheckCircle2,
  Clock,
  Euro,
  Calendar,
  Mail,
  Inbox,
  LayoutGrid,
} from "lucide-react";
import type { WorkshopsRow, RegistrationsRow } from "@/lib/supabase/tables";

interface RegistrationsListProps {
  workshops: WorkshopsRow[];
  registrations: RegistrationsRow[];
}

type StatusStyle = { label: string; color: string; bg: string };

const STATUS_CONFIG: Record<string, StatusStyle> = {
  paid: {
    label: "Payé",
    color: "var(--color-teal-deep)",
    bg: "color-mix(in srgb, var(--color-teal) 15%, transparent)",
  },
  pending: {
    label: "En attente",
    color: "var(--color-gold)",
    bg: "color-mix(in srgb, var(--color-gold) 18%, transparent)",
  },
  cancelled: {
    label: "Annulé",
    color: "var(--color-coral-deep)",
    bg: "color-mix(in srgb, var(--color-coral) 15%, transparent)",
  },
};

function getStatusStyle(status: string): StatusStyle {
  return STATUS_CONFIG[status] ?? {
    label: status || "Inconnu",
    color: "var(--color-muted)",
    bg: "color-mix(in srgb, var(--color-muted) 15%, transparent)",
  };
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatEuro(cents: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

export function RegistrationsList({
  workshops,
  registrations,
}: RegistrationsListProps) {
  const [selectedWorkshop, setSelectedWorkshop] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const workshopTitle = (id: string): string => {
    const w = workshops.find((w: WorkshopsRow) => w.id === id);
    return w?.title ?? "Atelier introuvable";
  };

  const workshopEventDate = (id: string): string | null => {
    const w = workshops.find((w: WorkshopsRow) => w.id === id);
    return w?.event_date ?? null;
  };

  const filteredRegistrations = useMemo(() => {
    return registrations.filter((r: RegistrationsRow) => {
      if (selectedWorkshop !== "all" && r.workshop_id !== selectedWorkshop)
        return false;
      if (statusFilter !== "all" && r.payment_status !== statusFilter)
        return false;
      return true;
    });
  }, [registrations, selectedWorkshop, statusFilter]);

  const stats = useMemo(() => {
    const paid = registrations.filter(
      (r: RegistrationsRow) => r.payment_status === "paid"
    );
    const pending = registrations.filter(
      (r: RegistrationsRow) => r.payment_status === "pending"
    );
    const revenue = paid.reduce(
      (sum: number, r: RegistrationsRow) => sum + (r.amount_total ?? 0),
      0
    );
    return {
      total: registrations.length,
      paid: paid.length,
      pending: pending.length,
      revenue,
    };
  }, [registrations]);

  const workshopRegCount = (id: string): number =>
    registrations.filter((r: RegistrationsRow) => r.workshop_id === id).length;

  const statusFilters: { value: string; label: string }[] = [
    { value: "all", label: "Tous" },
    { value: "paid", label: "Payés" },
    { value: "pending", label: "En attente" },
  ];

  if (workshops.length === 0) {
    return (
      <div className="flex flex-col">
        <div className="mb-10">
          <h1
            className="font-display text-4xl font-bold tracking-tight lg:text-5xl"
            style={{ color: "var(--color-ink)" }}
          >
            Inscriptions
          </h1>
          <p
            className="mt-3 text-lg"
            style={{ color: "var(--color-muted)" }}
          >
            Suivez les inscriptions reçues pour chacun de vos ateliers.
          </p>
        </div>

        <div
          className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] px-6 py-20 text-center"
          style={{
            backgroundColor: "var(--color-cream-warm)",
            border: "1px solid var(--color-border)",
          }}
        >
          <div
            className="mb-6 flex h-16 w-16 items-center justify-center rounded-full"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--color-coral) 12%, transparent)",
            }}
          >
            <Inbox size={28} style={{ color: "var(--color-coral)" }} />
          </div>
          <h2
            className="font-display text-2xl font-bold"
            style={{ color: "var(--color-ink)" }}
          >
            Aucun atelier publié
          </h2>
          <p
            className="mt-2 max-w-sm"
            style={{ color: "var(--color-muted)" }}
          >
            Créez votre premier atelier depuis le tableau de bord pour
            commencer à recevoir des inscriptions.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* ── Header ── */}
      <div className="mb-10">
        <h1
          className="font-display text-4xl font-bold tracking-tight lg:text-5xl"
          style={{ color: "var(--color-ink)" }}
        >
          Inscriptions
        </h1>
        <p
          className="mt-3 text-lg"
          style={{ color: "var(--color-muted)" }}
        >
          Suivez les inscriptions reçues pour chacun de vos ateliers et leur
          statut de paiement.
        </p>
      </div>

      {/* ── Stats ── */}
      <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          icon={<Users size={20} />}
          label="Total inscriptions"
          value={String(stats.total)}
          iconColor="var(--color-ink)"
          iconBg="color-mix(in srgb, var(--color-ink) 8%, transparent)"
        />
        <StatCard
          icon={<CheckCircle2 size={20} />}
          label="Payées"
          value={String(stats.paid)}
          iconColor="var(--color-teal-deep)"
          iconBg="color-mix(in srgb, var(--color-teal) 15%, transparent)"
        />
        <StatCard
          icon={<Clock size={20} />}
          label="En attente"
          value={String(stats.pending)}
          iconColor="var(--color-gold)"
          iconBg="color-mix(in srgb, var(--color-gold) 18%, transparent)"
        />
        <StatCard
          icon={<Euro size={20} />}
          label="Revenus"
          value={formatEuro(stats.revenue)}
          iconColor="var(--color-coral-deep)"
          iconBg="color-mix(in srgb, var(--color-coral) 15%, transparent)"
        />
      </div>

      {/* ── Workshop filter tabs ── */}
      <div className="mb-6 flex flex-wrap gap-2">
        <FilterTab
          active={selectedWorkshop === "all"}
          onClick={() => setSelectedWorkshop("all")}
          label="Tous les ateliers"
          count={registrations.length}
        />
        {workshops.map((w: WorkshopsRow) => (
          <FilterTab
            key={w.id}
            active={selectedWorkshop === w.id}
            onClick={() => setSelectedWorkshop(w.id)}
            label={w.title}
            count={workshopRegCount(w.id)}
          />
        ))}
      </div>

      {/* ── Status filter ── */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <span
          className="mr-1 text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--color-muted-light)" }}
        >
          Statut
        </span>
        {statusFilters.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => setStatusFilter(f.value)}
            className="rounded-[var(--radius-pill)] px-3.5 py-1.5 text-sm font-medium transition-all"
            style={{
              backgroundColor:
                statusFilter === f.value
                  ? "var(--color-ink)"
                  : "transparent",
              color:
                statusFilter === f.value
                  ? "var(--color-cream)"
                  : "var(--color-muted)",
              border: "1px solid var(--color-border)",
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* ── Registrations list ── */}
      {filteredRegistrations.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] px-6 py-16 text-center"
          style={{
            backgroundColor: "var(--color-cream-warm)",
            border: "1px solid var(--color-border)",
          }}
        >
          <div
            className="mb-5 flex h-14 w-14 items-center justify-center rounded-full"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--color-muted) 10%, transparent)",
            }}
          >
            <LayoutGrid size={24} style={{ color: "var(--color-muted)" }} />
          </div>
          <h3
            className="font-display text-xl font-bold"
            style={{ color: "var(--color-ink)" }}
          >
            Aucune inscription
          </h3>
          <p
            className="mt-2 max-w-sm text-sm"
            style={{ color: "var(--color-muted)" }}
          >
            Aucune inscription ne correspond aux filtres sélectionnés.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <AnimatePresence mode="popLayout">
            {filteredRegistrations.map((r: RegistrationsRow, i: number) => {
              const style = getStatusStyle(r.payment_status);
              const eventDate = workshopEventDate(r.workshop_id);
              return (
                <motion.div
                  key={r.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.3,
                    delay: i * 0.03,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-col gap-4 rounded-[var(--radius-md)] p-5 lg:flex-row lg:items-center lg:justify-between"
                  style={{
                    backgroundColor: "var(--color-cream-warm)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  {/* Left: attendee info */}
                  <div className="flex items-start gap-4">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold"
                      style={{
                        backgroundColor:
                          "color-mix(in srgb, var(--color-coral) 12%, transparent)",
                        color: "var(--color-coral-deep)",
                      }}
                    >
                      {(r.full_name ?? "?").charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p
                        className="font-display text-base font-bold leading-tight"
                        style={{ color: "var(--color-ink)" }}
                      >
                        {r.full_name ?? "Participant sans nom"}
                      </p>
                      <div
                        className="mt-1 flex items-center gap-1.5 text-sm"
                        style={{ color: "var(--color-muted)" }}
                      >
                        <Mail size={13} />
                        <span className="truncate">{r.email}</span>
                      </div>
                      <div
                        className="mt-2 flex items-center gap-1.5 text-xs"
                        style={{ color: "var(--color-muted-light)" }}
                      >
                        <Calendar size={12} />
                        <span>Inscrit le {formatDate(r.created_at)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Middle: workshop */}
                  <div
                    className="min-w-0 lg:max-w-[220px]"
                    style={{ color: "var(--color-muted)" }}
                  >
                    <p
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: "var(--color-muted-light)" }}
                    >
                      Atelier
                    </p>
                    <p
                      className="mt-1 truncate text-sm font-medium"
                      style={{ color: "var(--color-ink)" }}
                      title={workshopTitle(r.workshop_id)}
                    >
                      {workshopTitle(r.workshop_id)}
                    </p>
                    {eventDate && (
                      <p
                        className="mt-0.5 text-xs"
                        style={{ color: "var(--color-muted-light)" }}
                      >
                        {formatDate(eventDate)}
                      </p>
                    )}
                  </div>

                  {/* Right: status + amount */}
                  <div className="flex items-center justify-between gap-4 lg:flex-col lg:items-end lg:justify-center">
                    <span
                      className="rounded-[var(--radius-pill)] px-3 py-1 text-xs font-semibold"
                      style={{
                        backgroundColor: style.bg,
                        color: style.color,
                      }}
                    >
                      {style.label}
                    </span>
                    {r.amount_total != null && r.amount_total > 0 && (
                      <span
                        className="font-display text-sm font-bold"
                        style={{ color: "var(--color-ink)" }}
                      >
                        {formatEuro(r.amount_total)}
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  iconColor,
  iconBg,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  iconColor: string;
  iconBg: string;
}) {
  return (
    <div
      className="rounded-[var(--radius-md)] p-5"
      style={{
        backgroundColor: "var(--color-cream-warm)",
        border: "1px solid var(--color-border)",
      }}
    >
      <div
        className="mb-3 flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)]"
        style={{ backgroundColor: iconBg, color: iconColor }}
      >
        {icon}
      </div>
      <p
        className="font-display text-2xl font-bold"
        style={{ color: "var(--color-ink)" }}
      >
        {value}
      </p>
      <p
        className="mt-1 text-xs font-medium"
        style={{ color: "var(--color-muted)" }}
      >
        {label}
      </p>
    </div>
  );
}

function FilterTab({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-4 py-2 text-sm font-medium transition-all"
      style={{
        backgroundColor: active ? "var(--color-ink)" : "transparent",
        color: active ? "var(--color-cream)" : "var(--color-muted)",
        border: "1px solid var(--color-border)",
      }}
    >
      <span className="max-w-[180px] truncate">{label}</span>
      <span
        className="rounded-full px-1.5 py-0.5 text-xs font-bold"
        style={{
          backgroundColor: active
            ? "color-mix(in srgb, var(--color-cream) 18%, transparent)"
            : "color-mix(in srgb, var(--color-muted) 12%, transparent)",
          color: active ? "var(--color-cream)" : "var(--color-muted)",
        }}
      >
        {count}
      </span>
    </button>
  );
}
