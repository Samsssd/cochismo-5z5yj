import { createClient } from "@/lib/supabase/server";
import { TABLES, WorkshopsRow } from "@/lib/supabase/tables";
import { WorkshopsCatalog } from "@/components/WorkshopsCatalog";

export const metadata = {
  title: "Ateliers & webinaires · Cochismo",
  description:
    "Découvrez les webinaires de formation disponibles sur Cochismo. Thème, date, prix — réservez votre place en quelques clics.",
};

type CatalogWorkshop = Pick<
  WorkshopsRow,
  "id" | "title" | "description" | "event_date" | "price_cents" | "max_seats"
>;

export default async function WorkshopsPage() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from(TABLES.workshops)
    .select(
      "id, title, description, event_date, price_cents, max_seats"
    )
    .order("event_date", { ascending: true });

  const workshops: CatalogWorkshop[] =
    !error && data ? (data as CatalogWorkshop[]) : [];

  return (
    <main
      className="grain relative min-h-screen overflow-hidden"
      style={{
        backgroundColor: "var(--color-cream)",
        color: "var(--color-ink)",
      }}
    >
      <div
        className="pointer-events-none absolute -right-[15%] -top-[20%] h-[520px] w-[520px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--color-coral), transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-[15%] -left-[10%] h-[420px] w-[420px] rounded-full opacity-15 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--color-teal), transparent 70%)",
        }}
      />

      <section className="relative mx-auto max-w-7xl px-6 pt-28 pb-10 lg:px-10 lg:pt-36">
        <div className="flex flex-col items-start gap-6">
          <div
            className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-4 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--color-teal) 15%, transparent)",
              color: "var(--color-teal-deep)",
              border:
                "1px solid color-mix(in srgb, var(--color-teal) 30%, transparent)",
            }}
          >
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: "var(--color-teal)" }}
            />
            Catalogue public · Accès libre
          </div>

          <h1
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-balance lg:text-6xl"
            style={{ color: "var(--color-ink)" }}
          >
            Ateliers &amp; webinaires
            <br />
            <span style={{ color: "var(--color-coral)" }}>à venir.</span>
          </h1>

          <p
            className="max-w-2xl text-lg leading-relaxed text-pretty"
            style={{ color: "var(--color-muted)" }}
          >
            Parcourez les formations proposées par les coachs de Cochismo.
            Choisissez un atelier selon le thème, la date et le prix, puis
            réservez votre place en un paiement sécurisé — le lien de visio
            s&apos;affichera uniquement après règlement.
          </p>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-28 lg:px-10 lg:pb-36">
        <WorkshopsCatalog workshops={workshops} />
      </section>
    </main>
  );
}
