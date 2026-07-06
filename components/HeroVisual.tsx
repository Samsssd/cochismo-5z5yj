"use client";

import { motion } from "framer-motion";
import { Video, Lock, CreditCard, Sparkles } from "lucide-react";

export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      {/* Animated gradient orb */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, var(--color-coral), var(--color-coral-deep) 50%, var(--color-ink) 100%)",
          filter: "blur(2px)",
        }}
        animate={{
          scale: [1, 1.05, 1],
          rotate: [0, 8, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating glass cards */}
      <motion.div
        className="absolute left-0 top-[18%] flex items-center gap-3 rounded-[var(--radius-md)] px-4 py-3 shadow-lg backdrop-blur-md"
        style={{
          backgroundColor: "color-mix(in srgb, var(--color-cream) 90%, transparent)",
          border: "1px solid var(--color-border)",
        }}
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <Video
            size={20}
            style={{ color: "var(--color-coral)" }}
            strokeWidth={2.5}
          />
        </motion.div>
        <div className="flex flex-col">
          <span
            className="text-xs font-semibold"
            style={{ color: "var(--color-ink)" }}
          >
            Webinaire live
          </span>
          <span
            className="text-[10px]"
            style={{ color: "var(--color-muted)" }}
          >
            Accès instantané
          </span>
        </div>
      </motion.div>

      <motion.div
        className="absolute right-0 top-[42%] flex items-center gap-3 rounded-[var(--radius-md)] px-4 py-3 shadow-lg backdrop-blur-md"
        style={{
          backgroundColor: "color-mix(in srgb, var(--color-cream) 90%, transparent)",
          border: "1px solid var(--color-border)",
        }}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        >
          <CreditCard
            size={20}
            style={{ color: "var(--color-teal)" }}
            strokeWidth={2.5}
          />
        </motion.div>
        <div className="flex flex-col">
          <span
            className="text-xs font-semibold"
            style={{ color: "var(--color-ink)" }}
          >
            Paiement sécurisé
          </span>
          <span
            className="text-[10px]"
            style={{ color: "var(--color-muted)" }}
          >
            Stripe Checkout
          </span>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-[14%] left-[22%] flex items-center gap-3 rounded-[var(--radius-md)] px-4 py-3 shadow-lg backdrop-blur-md"
        style={{
          backgroundColor: "color-mix(in srgb, var(--color-cream) 90%, transparent)",
          border: "1px solid var(--color-border)",
        }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        >
          <Lock
            size={20}
            style={{ color: "var(--color-gold)" }}
            strokeWidth={2.5}
          />
        </motion.div>
        <div className="flex flex-col">
          <span
            className="text-xs font-semibold"
            style={{ color: "var(--color-ink)" }}
          >
            Lien visio débloqué
          </span>
          <span
            className="text-[10px]"
            style={{ color: "var(--color-muted)" }}
          >
            Après règlement
          </span>
        </div>
      </motion.div>

      {/* Sparkle accents */}
      <motion.div
        className="absolute right-[12%] top-[8%]"
        animate={{
          opacity: [0.3, 1, 0.3],
          scale: [0.8, 1.2, 0.8],
        }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles size={24} style={{ color: "var(--color-gold)" }} />
      </motion.div>
    </div>
  );
}
