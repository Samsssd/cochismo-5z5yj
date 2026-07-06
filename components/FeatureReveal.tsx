"use client";

import { motion } from "framer-motion";
import { Video, Lock, CreditCard, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  accent: string;
};

const features: Feature[] = [
  {
    icon: Video,
    title: "Webinaires live",
    description:
      "Diffusez vos sessions de formation en visioconférence. Chaque atelier a sa date, son thème et son lien privé.",
    accent: "var(--color-coral)",
  },
  {
    icon: CreditCard,
    title: "Paiement sécurisé",
    description:
      "Vos clients paient via Stripe Checkout. Encaissement fiable, gestion des devises, reçus automatiques.",
    accent: "var(--color-teal)",
  },
  {
    icon: Lock,
    title: "Accès débloqué",
    description:
      "Le lien de la visio n&rsquo;apparaît qu&rsquo;une fois le paiement confirmé. Fin les inscriptions fantômes.",
    accent: "var(--color-gold)",
  },
  {
    icon: Users,
    title: "Suivi des inscrits",
    description:
      "Visualisez chaque inscription, son statut de paiement et gérez vos places disponibles en temps réel.",
    accent: "var(--color-coral-deep)",
  },
];

export function FeatureReveal() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {features.map((feature, i) => {
        const Icon = feature.icon;
        return (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group rounded-[var(--radius-lg)] p-8 transition-all"
            style={{
              backgroundColor: "var(--color-cream-warm)",
              border: "1px solid var(--color-border)",
            }}
          >
            <div
              className="mb-6 flex h-14 w-14 items-center justify-center rounded-[var(--radius-md)] transition-transform group-hover:scale-110"
              style={{
                backgroundColor: "color-mix(in srgb, var(--color-ink) 5%, transparent)",
              }}
            >
              <Icon size={26} strokeWidth={2.2} style={{ color: feature.accent }} />
            </div>
            <h3
              className="font-display text-xl font-bold tracking-tight"
              style={{ color: "var(--color-ink)" }}
            >
              {feature.title}
            </h3>
            <p
              className="mt-3 text-sm leading-relaxed"
              style={{ color: "var(--color-muted)" }}
            >
              {feature.description}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
