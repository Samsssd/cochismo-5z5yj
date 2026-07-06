"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/app/actions/auth";

const navLinks = [
  { href: "/workshops", label: "Ateliers" },
  { href: "/dashboard", label: "Espace coach" },
] as const;

export function Header({ user }: { user: { email: string | null } | null }) {
  const pathname = usePathname();

  return (
    <header
      className="sticky top-0 z-50 w-full border-b backdrop-blur-xl"
      style={{
        backgroundColor: "color-mix(in srgb, var(--color-cream) 82%, transparent)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" className="group flex items-center gap-2.5">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] font-display text-lg font-bold"
            style={{
              backgroundColor: "var(--color-ink)",
              color: "var(--color-coral)",
            }}
          >
            C
          </span>
          <span
            className="font-display text-xl font-bold tracking-tight"
            style={{ color: "var(--color-ink)" }}
          >
            Cochismo
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-[var(--radius-xs)] px-4 py-2 text-sm font-medium transition-colors"
                style={{
                  color: isActive
                    ? "var(--color-ink)"
                    : "var(--color-muted)",
                  backgroundColor: isActive
                    ? "color-mix(in srgb, var(--color-ink) 6%, transparent)"
                    : "transparent",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span
                className="hidden text-sm font-medium sm:inline"
                style={{ color: "var(--color-muted)" }}
              >
                {user.email}
              </span>
              <form action={signOut}>
                <button
                  type="submit"
                  className="rounded-[var(--radius-pill)] px-5 py-2 text-sm font-semibold transition-all hover:scale-[1.03]"
                  style={{
                    backgroundColor: "var(--color-ink)",
                    color: "var(--color-cream)",
                  }}
                >
                  Déconnexion
                </button>
              </form>
            </>
          ) : (
            <Link
              href="/auth"
              className="rounded-[var(--radius-pill)] px-5 py-2 text-sm font-semibold transition-all hover:scale-[1.03]"
              style={{
                backgroundColor: "var(--color-coral)",
                color: "var(--color-cream)",
              }}
            >
              Connexion
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
