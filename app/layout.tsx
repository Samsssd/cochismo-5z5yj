import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cochismo — Webinaires de formation",
  description:
    "La plateforme de vente de places pour webinaires de formation. Paiement sécurisé et déverrouillage du lien visio après règlement.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <html lang="fr">
      <body
        className="flex min-h-screen flex-col font-body antialiased"
        style={{ backgroundColor: "var(--color-cream)" }}
      >
        <Header user={user ? { email: user.email ?? null } : null} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
