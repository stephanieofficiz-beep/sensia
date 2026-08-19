import type { Metadata } from "next";

import { VueEmotions } from "@/components/vues/VueEmotions";

export const metadata: Metadata = {
  title: "Émotions — Sensia",
  description: "Les états émotionnels, et le corps comme porte d'entrée.",
};

export default function Page() {
  return <VueEmotions />;
}
