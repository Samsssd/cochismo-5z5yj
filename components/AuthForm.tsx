"use client";
import { useActionState, useState } from "react";
import { Loader2, ArrowRight, User, Mail, Lock } from "lucide-react";
import { AuthState, signIn, signUp } from "@/app/actions/auth";

export function AuthForm() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");

  const [signInState, signInAction, signInPending] = useActionState<
    AuthState,
    FormData
  >(signIn, null);
  const [signUpState, signUpAction, signUpPending] = useActionState<
    AuthState,
    FormData
  >(signUp, null);

  const isSignUp = mode === "signup";
  const pending = isSignUp ? signUpPending : signInPending;
  const error = isSignUp ? signUpState?.error : signInState?.error;

  return (
    <div
      className="rounded-[var(--radius-lg)] p-7"
      style={{
        backgroundColor: "var(--color-ink-soft)",
        border: "1px solid var(--color-border-light)",
        boxShadow: "var(--shadow-lift)",
      }}
    >
      <div
        className="mb-6 grid grid-cols-2 gap-1 rounded-[var(--radius-pill)] p-1"
        style={{
          backgroundColor: "var(--color-ink-elevated)",
        }}
      >
        <button
          type="button"
          onClick={() => setMode("signin")}
          className="rounded-[var(--radius-pill)] py-2 text-sm font-semibold transition-all"
          style={{
            backgroundColor:
              mode === "signin" ? "var(--color-coral)" : "transparent",
            color: mode === "signin" ? "var(--color-cream)" : "var(--color-muted-light)",
          }}
        >
          Connexion
        </button>
        <button
          type="button"
          onClick={() => setMode("signup")}
          className="rounded-[var(--radius-pill)] py-2 text-sm font-semibold transition-all"
          style={{
            backgroundColor:
              mode === "signup" ? "var(--color-coral)" : "transparent",
            color: mode === "signup" ? "var(--color-cream)" : "var(--color-muted-light)",
          }}
        >
          Inscription
        </button>
      </div>

      <form action={isSignUp ? signUpAction : signInAction} className="flex flex-col gap-4">
        {isSignUp && (
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="full_name"
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--color-muted-light)" }}
            >
              Nom complet
            </label>
            <div className="relative">
              <User
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
                style={{ color: "var(--color-muted-light)" }}
              />
              <input
                id="full_name"
                name="full_name"
                type="text"
                required
                autoComplete="name"
                placeholder="Jean Dupont"
                className="w-full rounded-[var(--radius-sm)] py-3 pl-10 pr-4 text-sm outline-none transition-all focus:ring-2"
                style={{
                  backgroundColor: "var(--color-ink-elevated)",
                  color: "var(--color-cream)",
                  border: "1px solid var(--color-border-light)",
                }}
              />
            </div>
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="email"
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--color-muted-light)" }}
          >
            E-mail
          </label>
          <div className="relative">
            <Mail
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
              style={{ color: "var(--color-muted-light)" }}
            />
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="vous@exemple.com"
              className="w-full rounded-[var(--radius-sm)] py-3 pl-10 pr-4 text-sm outline-none transition-all focus:ring-2"
              style={{
                backgroundColor: "var(--color-ink-elevated)",
                color: "var(--color-cream)",
                border: "1px solid var(--color-border-light)",
              }}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="password"
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--color-muted-light)" }}
          >
            Mot de passe
          </label>
          <div className="relative">
            <Lock
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
              style={{ color: "var(--color-muted-light)" }}
            />
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete={isSignUp ? "new-password" : "current-password"}
              minLength={6}
              placeholder="••••••••"
              className="w-full rounded-[var(--radius-sm)] py-3 pl-10 pr-4 text-sm outline-none transition-all focus:ring-2"
              style={{
                backgroundColor: "var(--color-ink-elevated)",
                color: "var(--color-cream)",
                border: "1px solid var(--color-border-light)",
              }}
            />
          </div>
        </div>

        {error && (
          <p
            className="rounded-[var(--radius-sm)] px-4 py-2.5 text-sm"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--color-coral-deep) 15%, transparent)",
              color: "var(--color-coral-soft)",
              border: "1px solid color-mix(in srgb, var(--color-coral-deep) 30%, transparent)",
            }}
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="mt-2 flex items-center justify-center gap-2 rounded-[var(--radius-sm)] py-3.5 text-sm font-semibold transition-all disabled:opacity-60"
          style={{
            backgroundColor: "var(--color-coral)",
            color: "var(--color-cream)",
            boxShadow: pending ? "none" : "var(--shadow-glow)",
          }}
        >
          {pending ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Traitement…
            </>
          ) : (
            <>
              {isSignUp ? "Créer mon compte" : "Se connecter"}
              <ArrowRight size={16} />
            </>
          )}
        </button>
      </form>

      <p
        className="mt-5 text-center text-xs"
        style={{ color: "var(--color-muted-light)" }}
      >
        {isSignUp
          ? "Déjà un compte ?"
          : "Pas encore de compte ?"}{" "}
        <button
          type="button"
          onClick={() => setMode(isSignUp ? "signin" : "signup")}
          className="font-semibold underline underline-offset-2 transition-colors"
          style={{ color: "var(--color-teal)" }}
        >
          {isSignUp ? "Connectez-vous" : "Inscrivez-vous"}
        </button>
      </p>
    </div>
  );
}
