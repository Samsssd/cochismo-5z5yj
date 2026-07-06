"use client";

import { motion } from "framer-motion";
import { Calendar, CreditCard, Video } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Step = {
  num: string;
  icon: LucideIcon;
  title: string;
  description: string;
};

const steps: Step[] = [
  {
    num: "01",
    icon: Calendar,
    title: "Le coach crée son atelier",
    description:
      "Titre, description, date, prix et nombre de places. Le lien visio reste privé, connu du coach seul.",
  },
  {
    num: "02",
    icon: CreditCard,
    title: "Le client s&rsquo;inscrit et paie",
    description:
      "Le visiteur remplit son nom et son email, puis est redirigé vers Stripe Checkout pour un règlement sécurisé.",
  },
  {
    num: "03",
    icon: Video,
    title: "Le lien visio se débloque",
    description:
      "Après paiement confirmé, la page de retour affiche enfin le lien secret de la visioconférence. Prêt à se former.",
  },
];

export function StepsReveal() {
  return (
    <div className="relative grid gap-8 md:grid-cols-3">
      {steps.map((step, i) => {
        const Icon = step.icon;
        return (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="relative flex flex-col"
          >
            <div className="flex items-center gap-4">
              <span
                className="font-display text-5xl font-bold"
                style={{ color: "var(--color-coral)" }}
              >
                {step.num}
              </span>
              <div
                className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)]"
                style={{
                  backgroundColor: "var(--color-ink)",
                }}
              >
                <Icon
                  size={22}
                  strokeWidth={2.2}
                  style={{ color: "var(--color-cream)" }}
                />
              </div>
            </div>
            <h3
              className="mt-6 font-display text-lg font-bold tracking-tight"
              style={{ color: "var(--color-ink)" }}
            >
              {step.title}
            </h3>
            <p
              className="mt-3 text-sm leading-relaxed"
              style={{ color: "var(--color-muted)" }}
            >
              {step.description}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
