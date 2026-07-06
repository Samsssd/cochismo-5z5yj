import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { TABLES, WorkshopsRow, RegistrationsRow } from "@/lib/supabase/tables";
import { RegistrationsList } from "@/components/RegistrationsList";

export default async function RegistrationsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const { data: workshops } = await supabase
    .from(TABLES.workshops)
    .select("*")
    .eq("user_id", user.id)
    .order("event_date", { ascending: false });

  const workshopList: WorkshopsRow[] = workshops ?? [];

  const workshopIds = workshopList.map((w: WorkshopsRow) => w.id);

  let registrations: RegistrationsRow[] = [];
  if (workshopIds.length > 0) {
    const { data: regs } = await supabase
      .from(TABLES.registrations)
      .select("*")
      .in("workshop_id", workshopIds)
      .order("created_at", { ascending: false });
    registrations = regs ?? [];
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:px-10 lg:py-16">
      <Link
        href="/dashboard"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-70"
        style={{ color: "var(--color-muted)" }}
      >
        <ArrowLeft size={16} />
        Retour au tableau de bord
      </Link>

      <RegistrationsList workshops={workshopList} registrations={registrations} />
    </div>
  );
}
