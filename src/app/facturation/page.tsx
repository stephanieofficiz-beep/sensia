import type { Metadata } from "next";

import { VueCompta } from "@/components/vues/VueCompta";

export const metadata: Metadata = {
  title: "Facturation — Sensia",
  description: "Factures, suivi des encaissements et paramètres du cabinet.",
};

export default function Page() {
  return <VueCompta />;
}
