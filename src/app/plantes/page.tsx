import type { Metadata } from "next";

import { VueFiches } from "@/components/vues/VueFiches";

export const metadata: Metadata = {
  title: "Plantes et huiles — Sensia",
  description: "Fiches de plantes, huiles essentielles, gemmothérapie et compléments.",
};

export default function Page() {
  return <VueFiches />;
}
