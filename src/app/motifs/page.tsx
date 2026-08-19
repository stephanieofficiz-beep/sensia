import type { Metadata } from "next";

import { VueMotifs } from "@/components/vues/VueMotifs";

export const metadata: Metadata = {
  title: "Motifs — Sensia",
  description: "Les motifs de consultation, rangés par sphère.",
};

export default function Page() {
  return <VueMotifs />;
}
