"use client";

import { useState, useTransition, useRef, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Calendar,
  Users,
  Video,
  AlertCircle,
  CheckCircle2,
  Lock,
  Sparkles,
} from "lucide-react";
import { createWorkshop, updateWorkshop, deleteWorkshop } from "@/app/actions/workshops";
import type { WorkshopCreate, WorkshopUpdate } from "@/lib/schemas/workshop";
import type { WorkshopsRow } from "@/lib/supabase/tables";

function formatPrice(cents: number): string {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(
    (cents ?? 0) / 100
  );
}

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("fr-FR", {
      dateStyle: "long",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function toLocalInput(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

const FIELD_LABELS = {
  title: "Titre de l'atelier",
  description: "Description",
  eventDate: "Date & heure de l'événement",
  priceEuros: "Prix par place (€)",
  maxSeats: "Nombre de places",
  videoLink: "Lien visio secret (dévoilé après paiement)",
} as const;

export function WorkshopManager({ workshops }: { workshops: WorkshopsRow[] }) {
  const router = useRouter();
  const [mode, setMode] = useState<"list" | "form">("list");
  const [editing, setEditing] = useState<WorkshopsRow | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [pendingDelete, startDelete] = useTransition();

  function startCreate() {
    setEditing(null);
    setMode("form");
  }

  function startEdit(w: WorkshopsRow) {
    setEditing(w);
    setMode("form");
  }

  function handleDone() {
    setMode("list");
    setEditing(null);
    router.refresh();
  }

  function handleCancel() {
    setMode("list");
    setEditing(null);
  }

  function handleDelete(id: string) {
    setDeleteError(null);
    startDelete(async () => {
      const res = await deleteWorkshop(id);
      if (res.error) {
        setDeleteError(res.error);
        setConfirmId(null);
      } else {
        setConfirmId(null);
        router.refresh();
      }
    });
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            className="font-display text-2xl font-bold tracking-tight lg:text-3xl"
            style={{ color: "var(--color-ink)" }}
          >
            Gestion des ateliers
          </h2>
          <p className="mt-1 text-sm" style={{ color: "var(--color-muted)" }}>
            {workshops.length} atelier{workshops.length > 1 ? "s" : ""} dans votre catalogue
          </p>
        </div>

        {mode === "list" && (
          <button
            type="button"
            onClick={startCreate}
            className="group inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] px-5 py-3 text-sm font-semibold transition-all hover:scale-[1.02]"
            style={{
              backgroundColor: "var(--color-coral)",
              color: "var(--color-cream)",
              boxShadow: "var(--shadow-glow)",
            }}
          >
            <Plus size={18} />
            Nouvel atelier
          </button>
        )}
      </div>

      {deleteError && (
        <div
          className="flex items-start gap-3 rounded-[var(--radius-sm)] p-4 text-sm"
          style={{
            backgroundColor: "color-mix(in srgb, var(--color-coral) 10%, transparent)",
            color: "var(--color-coral-deep)",
            border: "1px solid color-mix(in srgb, var(--color-coral) 30%, transparent)",
          }}
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <span>{deleteError}</span>
        </div>
      )}

      <AnimatePresence mode="wait">
        {mode === "form" ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <WorkshopForm initial={editing} onDone={handleDone} onCancel={handleCancel} />
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {workshops.length === 0 ? (
              <EmptyState onCreate={startCreate} />
            ) : (
              <div className="grid gap-5 md:grid-cols-2">
                {workshops.map((w: WorkshopsRow, i: number) => (
                  <WorkshopCard
                    key={w.id}
                    workshop={w}
                    index={i}
                    onEdit={() => startEdit(w)}
                    onDelete={() => {
                      setDeleteError(null);
                      setConfirmId(w.id);
                    }}
                  />
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete confirm modal */}
      <AnimatePresence>
        {confirmId && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ backgroundColor: "rgba(14, 14, 18, 0.55)" }}
            onClick={() => !pendingDelete && setConfirmId(null)}
          >
            <motion.div
              className="w-full max-w-md rounded-[var(--radius-lg)] p-6"
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              style={{
                backgroundColor: "var(--color-cream)",
                boxShadow: "var(--shadow-lift)",
              }}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
            >
              <div className="flex items-start gap-4">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)]"
                  style={{
                    backgroundColor: "color-mix(in srgb, var(--color-coral) 15%, transparent)",
                    color: "var(--color-coral-deep)",
                  }}
                >
                  <Trash2 size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg font-bold" style={{ color: "var(--color-ink)" }}>
                    Supprimer cet atelier ?
                  </h3>
                  <p className="mt-1 text-sm" style={{ color: "var(--color-muted)" }}>
                    Cette action est définitive. Les inscriptions associées ne seront plus
                    accessibles depuis ce catalogue.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmId(null)}
                  disabled={pendingDelete}
                  className="rounded-[var(--radius-pill)] px-4 py-2 text-sm font-semibold transition-opacity disabled:opacity-50"
                  style={{
                    color: "var(--color-ink)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(confirmId)}
                  disabled={pendingDelete}
                  className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-4 py-2 text-sm font-semibold text-white transition-all disabled:opacity-60"
                  style={{ backgroundColor: "var(--color-coral-deep)" }}
                >
                  {pendingDelete ? (
                    <>
                      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Suppression…
                    </>
                  ) : (
                    <>
                      <Trash2 size={15} />
                      Supprimer
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function WorkshopCard({
  workshop,
  index,
  onEdit,
  onDelete,
}: {
  workshop: WorkshopsRow;
  index: number;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const isUpcoming = new Date(workshop.event_date).getTime() > Date.now();
  const hasVideo = (workshop.video_link ?? "").length > 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.3) }}
      className="group flex flex-col rounded-[var(--radius-lg)] p-6 transition-all hover:scale-[1.01]"
      style={{
        backgroundColor: "var(--color-cream-warm)",
        border: "1px solid var(--color-border)",
        boxShadow: "var(--shadow-soft)",
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide"
              style={{
                backgroundColor: isUpcoming
                  ? "color-mix(in srgb, var(--color-teal) 15%, transparent)"
                  : "color-mix(in srgb, var(--color-muted) 15%, transparent)",
                color: isUpcoming ? "var(--color-teal-deep)" : "var(--color-muted)",
              }}
            >
              {isUpcoming ? <Sparkles size={11} /> : <Calendar size={11} />}
              {isUpcoming ? "À venir" : "Passé"}
            </span>
          </div>
          <h3 className="font-display text-xl font-bold leading-tight" style={{ color: "var(--color-ink)" }}>
            {workshop.title}
          </h3>
        </div>
        <div className="text-right">
          <div className="font-display text-2xl font-bold" style={{ color: "var(--color-coral)" }}>
            {formatPrice(workshop.price_cents)}
          </div>
          <div className="text-[11px] uppercase tracking-wide" style={{ color: "var(--color-muted)" }}>
            par place
          </div>
        </div>
      </div>

      {workshop.description && (
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
          {workshop.description}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-3 text-xs" style={{ color: "var(--color-muted)" }}>
        <span className="inline-flex items-center gap-1.5">
          <Calendar size={13} />
          {formatDate(workshop.event_date)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Users size={13} />
          {workshop.max_seats ?? 0} places
        </span>
        <span
          className="inline-flex items-center gap-1.5"
          style={{ color: hasVideo ? "var(--color-teal-deep)" : "var(--color-muted)" }}
        >
          {hasVideo ? <Video size={13} /> : <Lock size={13} />}
          {hasVideo ? "Lien visio configuré" : "Lien visio manquant"}
        </span>
      </div>

      <div className="mt-5 flex items-center gap-2 border-t pt-4" style={{ borderColor: "var(--color-border)" }}>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-3.5 py-2 text-xs font-semibold transition-all hover:scale-[1.03]"
          style={{
            backgroundColor: "var(--color-ink)",
            color: "var(--color-cream)",
          }}
        >
          <Pencil size={13} />
          Modifier
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-3.5 py-2 text-xs font-semibold transition-all hover:scale-[1.03]"
          style={{
            color: "var(--color-coral-deep)",
            border: "1px solid color-mix(in srgb, var(--color-coral) 30%, transparent)",
          }}
        >
          <Trash2 size={13} />
          Supprimer
        </button>
      </div>
    </motion.article>
  );
}

function EmptyState({ onCreate }: { onCreate: () => void }) {
  return (
    <div
      className="flex flex-col items-center justify-center rounded-[var(--radius-xl)] px-6 py-20 text-center"
      style={{
        backgroundColor: "var(--color-cream-warm)",
        border: "1px dashed color-mix(in srgb, var(--color-muted) 30%, transparent)",
      }}
    >
      <div
        className="mb-5 flex h-16 w-16 items-center justify-center rounded-full"
        style={{
          backgroundColor: "color-mix(in srgb, var(--color-coral) 12%, transparent)",
          color: "var(--color-coral)",
        }}
      >
        <Calendar size={28} />
      </div>
      <h3 className="font-display text-2xl font-bold" style={{ color: "var(--color-ink)" }}>
        Aucun atelier pour l&apos;instant
      </h3>
      <p className="mt-2 max-w-sm text-sm" style={{ color: "var(--color-muted)" }}>
        Créez votre premier webinaire pour commencer à vendre des places et
        débloquer l&apos;accès visio après règlement.
      </p>
      <button
        type="button"
        onClick={onCreate}
        className="mt-6 inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-5 py-3 text-sm font-semibold transition-all hover:scale-[1.02]"
        style={{
          backgroundColor: "var(--color-coral)",
          color: "var(--color-cream)",
          boxShadow: "var(--shadow-glow)",
        }}
      >
        <Plus size={18} />
        Créer un atelier
      </button>
    </div>
  );
}

function WorkshopForm({
  initial,
  onDone,
  onCancel,
}: {
  initial: WorkshopsRow | null;
  onDone: () => void;
  onCancel: () => void;
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const form = formRef.current;
    if (!form) return;
    const fd = new FormData(form);

    const title = String(fd.get("title") ?? "").trim();
    if (!title) {
      setError("Le titre de l'atelier est requis.");
      return;
    }

    const eventDateRaw = String(fd.get("event_date") ?? "").trim();
    if (!eventDateRaw) {
      setError("La date de l'événement est requise.");
      return;
    }

    const priceEuros = Number(fd.get("price_euros") ?? 0);
    if (!Number.isFinite(priceEuros) || priceEuros <= 0) {
      setError("Le prix par place doit être un montant positif.");
      return;
    }

    const maxSeats = Math.round(Number(fd.get("max_seats") ?? 0));
    if (!Number.isFinite(maxSeats) || maxSeats <= 0) {
      setError("Le nombre de places doit être un entier positif.");
      return;
    }

    const videoLink = String(fd.get("video_link") ?? "").trim();

    const payload: WorkshopCreate = {
      title,
      description: String(fd.get("description") ?? "").trim(),
      event_date: new Date(eventDateRaw).toISOString(),
      price_cents: Math.round(priceEuros * 100),
      video_link: videoLink,
      max_seats: maxSeats,
    };

    startTransition(async () => {
      const res = initial
        ? await updateWorkshop(initial.id, payload as WorkshopUpdate)
        : await createWorkshop(payload);
      if (res.error) {
        setError(res.error);
      } else {
        setSuccess(initial ? "Atelier mis à jour." : "Atelier créé avec succès.");
        setTimeout(() => onDone(), 600);
      }
    });
  }

  const inputBaseClass =
    "w-full rounded-[var(--radius-sm)] px-4 py-3 text-sm outline-none transition-all focus:ring-2";
  const inputStyle: React.CSSProperties = {
    backgroundColor: "var(--color-cream)",
    color: "var(--color-ink)",
    border: "1px solid var(--color-border)",
  };
  const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide";
  const labelStyle: React.CSSProperties = { color: "var(--color-muted)" };

  return (
    <div
      className="rounded-[var(--radius-xl)] p-6 lg:p-8"
      style={{
        backgroundColor: "var(--color-cream-warm)",
        border: "1px solid var(--color-border)",
        boxShadow: "var(--shadow-lift)",
      }}
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl font-bold" style={{ color: "var(--color-ink)" }}>
            {initial ? "Modifier l'atelier" : "Nouvel atelier"}
          </h3>
          <p className="mt-1 text-sm" style={{ color: "var(--color-muted)" }}>
            {initial
              ? "Mettez à jour les détails de votre webinaire."
              : "Renseignez les détails de votre webinaire pour le publier."}
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-black/5"
          style={{ color: "var(--color-muted)" }}
          aria-label="Fermer le formulaire"
        >
          <X size={18} />
        </button>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label htmlFor="ws-title" className={labelClass} style={labelStyle}>
            {FIELD_LABELS.title}
          </label>
          <input
            id="ws-title"
            name="title"
            type="text"
            required
            defaultValue={initial?.title ?? ""}
            className={inputBaseClass}
            style={inputStyle}
            placeholder="Ex. Vendre ses prestations sans culpabiliser"
          />
        </div>

        <div>
          <label htmlFor="ws-description" className={labelBase()} style={labelStyle}>
            {FIELD_LABELS.description}
          </label>
          <textarea
            id="ws-description"
            name="description"
            rows={4}
            defaultValue={initial?.description ?? ""}
            className={inputBaseClass + " resize-none"}
            style={inputStyle}
            placeholder="Décrivez le contenu, les bénéfices et le public visé par ce webinaire."
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="ws-date" className={labelClass} style={labelStyle}>
              {FIELD_LABELS.eventDate}
            </label>
            <input
              id="ws-date"
              name="event_date"
              type="datetime-local"
              required
              defaultValue={initial ? toLocalInput(initial.event_date) : ""}
              className={inputBaseClass}
              style={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="ws-price" className={labelClass} style={labelStyle}>
              {FIELD_LABELS.priceEuros}
            </label>
            <input
              id="ws-price"
              name="price_euros"
              type="number"
              step="0.01"
              min="0"
              required
              defaultValue={initial ? (initial.price_cents / 100).toString() : ""}
              className={inputBaseClass}
              style={inputStyle}
              placeholder="49.00"
            />
          </div>

          <div>
            <label htmlFor="ws-seats" className={labelClass} style={labelStyle}>
              {FIELD_LABELS.maxSeats}
            </label>
            <input
              id="ws-seats"
              name="max_seats"
              type="number"
              min="1"
              step="1"
              required
              defaultValue={initial ? String(initial.max_seats ?? "") : ""}
              className={inputBaseClass}
              style={inputStyle}
              placeholder="50"
            />
          </div>

          <div>
            <label htmlFor="ws-video" className={labelClass} style={labelStyle}>
              {FIELD_LABELS.videoLink}
            </label>
            <input
              id="ws-video"
              name="video_link"
              type="url"
              defaultValue={initial?.video_link ?? ""}
              className={inputBaseClass}
              style={inputStyle}
              placeholder="https://meet.google.com/xxx-yyyy-zzz"
            />
          </div>
        </div>

        {error && (
          <div
            className="flex items-start gap-3 rounded-[var(--radius-sm)] p-3.5 text-sm"
            style={{
              backgroundColor: "color-mix(in srgb, var(--color-coral) 10%, transparent)",
              color: "var(--color-coral-deep)",
              border: "1px solid color-mix(in srgb, var(--color-coral) 30%, transparent)",
            }}
          >
            <AlertCircle size={17} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div
            className="flex items-start gap-3 rounded-[var(--radius-sm)] p-3.5 text-sm"
            style={{
              backgroundColor: "color-mix(in srgb, var(--color-teal) 10%, transparent)",
              color: "var(--color-teal-deep)",
              border: "1px solid color-mix(in srgb, var(--color-teal) 30%, transparent)",
            }}
          >
            <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
            <span>{success}</span>
          </div>
        )}

        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            disabled={pending}
            className="rounded-[var(--radius-pill)] px-5 py-3 text-sm font-semibold transition-opacity disabled:opacity-50"
            style={{
              color: "var(--color-ink)",
              border: "1px solid var(--color-border)",
            }}
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-[1.02] disabled:opacity-70"
            style={{
              backgroundColor: "var(--color-coral)",
              boxShadow: "var(--shadow-glow)",
            }}
          >
            {pending ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                Enregistrement…
              </>
            ) : initial ? (
              <>
                <CheckCircle2 size={17} />
                Enregistrer les modifications
              </>
            ) : (
              <>
                <Plus size={17} />
                Publier l&apos;atelier
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

function labelBase(): string {
  return "mb-1.5 block text-xs font-semibold uppercase tracking-wide";
}
