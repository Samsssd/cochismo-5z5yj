import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AuthForm } from "@/components/AuthForm";

export default async function AuthPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <section
      className="grain relative flex min-h-[calc(100vh-80px)] items-center justify-center overflow-hidden px-6 py-20"
      style={{ backgroundColor: "var(--color-ink)", color: "var(--color-cream)" }}
    >
      <div
        className="pointer-events-none absolute -right-[15%] -top-[20%] h-[500px] w-[500px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--color-coral), transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-[15%] -left-[10%] h-[400px] w-[400px] rounded-full opacity-15 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--color-teal), transparent 70%)",
        }}
      />

      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <div
            className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)]"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--color-coral) 18%, transparent)",
              border: "1px solid color-mix(in srgb, var(--color-coral) 35%, transparent)",
            }}
          >
            <span
              className="font-display text-xl font-bold"
              style={{ color: "var(--color-coral)" }}
            >
              C
            </span>
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight">
            Bienvenue sur Cochismo
          </h1>
          <p
            className="mt-2 text-sm"
            style={{ color: "var(--color-muted-light)" }}
          >
            Connectez-vous pour gérer vos ateliers ou réservez votre place.
          </p>
        </div>

        <AuthForm />
      </div>
    </section>
  );
}
