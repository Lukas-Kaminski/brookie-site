import type { Metadata } from "next";
import { AdminApp } from "@/components/painel/AdminApp";

export const metadata: Metadata = {
  title: "Painel — Brookie",
  robots: { index: false, follow: false },
};

export default function PainelPage() {
  return <AdminApp />;
}
