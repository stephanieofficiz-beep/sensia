"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { Decor } from "@/components/shell/Decor";
import { Entete } from "@/components/shell/Entete";
import { Panneau } from "@/components/panneaux/Panneau";
import { ongletDeChemin } from "@/lib/constantes";

/**
 * L'ossature commune : le décor en fond, l'en-tête collant, la colonne de
 * lecture, et le panneau de détail par-dessus.
 *
 * `data-tab` porte la couleur d'accent de l'onglet courant : tout ce qui
 * est accentué en dessous — le liseré de l'en-tête, les titres de section,
 * les boutons d'action — suit la navigation sans un octet de JavaScript.
 */
export function Coquille({ children }: { children: ReactNode }) {
  const onglet = ongletDeChemin(usePathname());

  return (
    <div data-tab={onglet}>
      <Decor />
      <div className="enveloppe max-w-[760px] mx-auto relative z-[1]">
        <Entete onglet={onglet} />
        <main className="px-4 pt-3.5 pb-[60px]">{children}</main>
      </div>
      <Panneau />
      {/* Cible de l'impression : remplie au moment d'imprimer une facture. */}
      <div id="impression" aria-hidden="true" />
    </div>
  );
}
