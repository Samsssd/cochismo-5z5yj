"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Copy,
  Check,
  ExternalLink,
  Video,
  Calendar,
  User,
  Sparkles,
} from "lucide-react";

type VideoLinkRevealProps = {
  videoLink: string;
  workshopTitle: string;
  eventDate: string;
  priceLabel: string;
  fullName: string;
};

export function VideoLinkReveal({
  videoLink,
  workshopTitle,
  eventDate,
  priceLabel,
  fullName,
}: VideoLinkRevealProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(videoLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // clipboard API may be unavailable — ignore
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden rounded-[var(--radius-lg)]"
      style={{
        backgroundColor: "var(--color-ink-elevated)",
        border: "1px solid var(--color-border-light)",
        boxShadow: "var(--shadow-lift)",
      }}
    >
      {/* Header strip */}
      <div
        className="flex items-center gap-3 px-6 py-4"
        style={{
          backgroundColor: "color-mix(in srgb, var(--color-teal) 12%, transparent)",
          borderBottom: "1px solid var(--color-border-light)",
        }}
      >
        <div
          className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)]"
          style={{
            backgroundColor: "color-mix(in srgb, var(--color-teal) 20%, transparent)",
          }}
        >
          <Video size={18} style={{ color: "var(--color-teal)" }} />
        </div>
        <div className="flex-1">
          <p
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--color-teal)" }}
          >
            Lien de visioconférence
          </p>
          <p className="text-sm" style={{ color: "var(--color-muted-light)" }}>
            Déverrouillé après paiement
          </p>
        </div>
        <Sparkles size={18} style={{ color: "var(--color-gold)" }} />
      </div>

      {/* Body */}
      <div className="px-6 py-6">
        <h2
          className="font-display text-2xl font-bold tracking-tight"
          style={{ color: "var(--color-cream)" }}
        >
          {workshopTitle}
        </h2>

        {/* Meta row */}
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          <div
            className="flex items-center gap-2 text-sm"
            style={{ color: "var(--color-muted-light)" }}
          >
            <Calendar size={15} />
            <span>{eventDate}</span>
          </div>
          {priceLabel ? (
            <div
              className="flex items-center gap-2 text-sm"
              style={{ color: "var(--color-muted-light)" }}
            >
              <span style={{ color: "var(--color-coral)" }}>●</span>
              <span>{priceLabel}</span>
            </div>
          ) : null}
          {fullName ? (
            <div
              className="flex items-center gap-2 text-sm"
              style={{ color: "var(--color-muted-light)" }}
            >
              <User size={15} />
              <span>{fullName}</span>
            </div>
          ) : null}
        </div>

        {/* Link display */}
        <div
          className="mt-6 flex items-center gap-3 rounded-[var(--radius-md)] p-4"
          style={{
            backgroundColor: "var(--color-ink-soft)",
            border: "1px solid var(--color-border-light)",
          }}
        >
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)]"
            style={{
              backgroundColor: "color-mix(in srgb, var(--color-coral) 15%, transparent)",
            }}
          >
            <Video size={18} style={{ color: "var(--color-coral)" }} />
          </div>
          <div className="min-w-0 flex-1">
            <p
              className="truncate font-mono text-sm"
              style={{ color: "var(--color-cream)" }}
              title={videoLink}
            >
              {videoLink}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="flex shrink-0 items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-xs font-semibold transition hover:opacity-90"
            style={{
              backgroundColor: "var(--color-ink-elevated)",
              color: "var(--color-cream)",
              border: "1px solid var(--color-border-light)",
            }}
            aria-label="Copier le lien de la visioconférence"
          >
            {copied ? (
              <>
                <Check size={14} style={{ color: "var(--color-teal)" }} />
                Copié
              </>
            ) : (
              <>
                <Copy size={14} />
                Copier
              </>
            )}
          </button>
        </div>

        {/* CTA */}
        <a
          href={videoLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] px-6 py-4 text-sm font-bold transition hover:opacity-90"
          style={{
            backgroundColor: "var(--color-coral)",
            color: "var(--color-cream)",
            boxShadow: "var(--shadow-glow)",
          }}
        >
          Rejoindre la visioconférence
          <ExternalLink size={16} />
        </a>
      </div>
    </motion.div>
  );
}
