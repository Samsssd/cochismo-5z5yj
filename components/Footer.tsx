import Link from "next/link";

const footerLinks = [
  { href: "/workshops", label: "Ateliers" },
  { href: "/dashboard", label: "Espace coach" },
  { href: "/auth", label: "Connexion" },
] as const;

export function Footer() {
  return (
    <footer
      className="mt-auto w-full border-t"
      style={{
        backgroundColor: "var(--color-ink)",
        color: "var(--color-cream)",
        borderColor: "var(--color-border-light)",
      }}
    >
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] font-display text-lg font-bold"
                style={{
                  backgroundColor: "var(--color-ink-elevated)",
                  color: "var(--color-coral)",
                }}
              >
                C
              </span>
              <span className="font-display text-xl font-bold tracking-tight">
                Cochismo
              </span>
            </div>
            <p
              className="mt-4 text-sm leading-relaxed"
              style={{ color: "var(--color-muted-light)" }}
            >
              La plateforme qui transforme votre expertise en webinaires
              rentables. Paiement sécurisé, accès instantané, zéro friction.
            </p>
          </div>

          <nav className="flex flex-col gap-3">
            <span
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--color-muted-light)" }}
            >
              Navigation
            </span>
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors hover:text-[var(--color-coral)]"
                style={{ color: "var(--color-cream)" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div
          className="mt-12 flex flex-col gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "var(--color-border-light)" }}
        >
          <span style={{ color: "var(--color-muted-light)" }}>
            © {new Date().getFullYear()} Cochismo. Tous droits réservés.
          </span>
          <span style={{ color: "var(--color-muted-light)" }}>
            Paiements sécurisés via Stripe
          </span>
        </div>
      </div>
    </footer>
  );
}
