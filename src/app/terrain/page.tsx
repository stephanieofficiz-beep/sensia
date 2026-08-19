import type { Metadata } from "next";

import { VueTerrain } from "@/components/vues/VueTerrain";

export const metadata: Metadata = {
  title: "Terrain — Sensia",
  description: "Les tempéraments hippocratiques et neurologiques.",
};

export default function Page() {
  return <VueTerrain />;
}
