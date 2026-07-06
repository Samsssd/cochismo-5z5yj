import { redirect } from "next/navigation";
import Link from "next/link";
import { CalendarDays, Users2, ArrowRight, LayoutDashboard } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { TABLES, WorkshopsRow } from "@/lib/supabase/tables";
import { WorkshopManager } from "@/components/WorkshopManager";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect("/auth");
  }

  const { data } = await supabase
    .from(TABLES.workshops)
    .select("*")
    .order("created_at", { ascending: false });

  const workshops: WorkshopsRow[] = (data ?? []) as WorkshopsRow[];

  const totalSeats = workshops.reduce((sum: number, w: WorkshopsRow) => sum + (w.max_seats ?? 0), 0);
  const upcoming = workshops.filter((w: WorkshopsRow) => new Date(w.event_date).getTime() > Date.now()).length;

  return (
    <div className="flex flex-col">
      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden"
        style={{ backgroundColor: "var(--color-ink)", color: "var(--color-cream)" }}
      >
        <div
          className="pointer-events-none absolute -right-[15%] -top-[25%] h-[500px] w-[500px] rounded-full opacity-25 blur-3xl"
          style={{
            background: "radial-gradient(circle, var(--color-coral), transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute -bottom-[20%] -left-[10%] h-[400px] w-[400px] rounded-full opacity-15 blur-3xl"
          style={{
            background: "radial-gradient(circle, var(--color-teal), transparent 70%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col items-start">
              <div
                className="mb-6 inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-4 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor: "color-mix(in srgb, var(--color-coral) 15%, transparent)",
                  color: "var(--color-coral-soft)",
                  border: "1px solid color-mix(in srgb, var(--color-coral) 30%, transparent)",
                }}
              >
                <LayoutDashboard size={14} />
                Espace coach
              </div>

              <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance lg:text-6xl">
                Vos ateliers,
                <br />
                <span style={{ color: "var(--color-coral)" }}>votre catalogue.</span>
              </h1>

              <p
                className="mt-5 max-w-xl text-base leading-relaxed text-pretty lg:text-lg"
                style={{ color: "var(--color-muted-light)" }}
              >
                Créez vos webinaires, fixez le prix des places et partagez le lien
                visio. Le déverrouillage s&apos;opère automatiquement après le
                règlement — vous n&apos;avez plus qu&apos;à animer.
              </p>
            </div>

            <Link
              href="/dashboard/registrations"
              className="group inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-5 py-3 text-sm font-semibold transition-all"
              style={{
                backgroundColor: "var(--color-cream)",
                color: "var(--color-ink)",
              }}
            >
              Voir les inscriptions
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* ── Stats ── */}
          <div className="mt-14 grid grid-cols-3 gap-4 lg:gap-6">
            <StatCard label="Ateliers publiés" value={String(workshops.length)} icon={<CalendarDays size={18} />} />
            <StatCard label="À venir" value={String(upcoming)} icon={<ArrowRight size={18} />} />
            <StatCard label="Places totales" value={String(totalSeats)} icon={<Users2 size={18} />} />
          </div>
        </div>
      </section>

      {/* ── MANAGER ── */}
      <section className="mx-auto w-full max-w-6xl px-6 py-16 lg:px-10 lg:py-20">
        <WorkshopManager workshops={workshops} />
      </section>
    </div>
  );
}

function StatCard({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div
      className="rounded-[var(--radius-md)] p-4 lg:p-5"
      style={{
        backgroundColor: "color-mix(in srgb, var(--color-cream) 8%, transparent)",
        border: "1px solid var(--color-border-light)",
      }}
    >
      <div className="flex items-center gap-2" style={{ color: "var(--color-muted-light)" }}>
        {icon}
        <span className="text-xs font-medium uppercase tracking-wide">{label}</span>
      </div>
      <div className="mt-2 font-display text-3xl font-bold lg:text-4xl" style={{ color: "var(--color-cream)" }}>
        {value}
      </div>
    </div>
  );
}
