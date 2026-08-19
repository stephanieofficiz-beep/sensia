import type { Metadata } from "next";

import { VueReseau } from "@/components/vues/VueReseau";

export const metadata: Metadata = {
  title: "Réseau — Sensia",
  description: "Vos correspondants, et d'où viennent vos clients.",
};

export default function Page() {
  return <VueReseau />;
}
