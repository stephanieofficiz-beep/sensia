"use client";

import { useEffect, useRef } from "react";

import { PanneauCorps } from "@/components/panneaux/PanneauCorps";
import { PanneauEmotion } from "@/components/panneaux/PanneauEmotion";
import { PanneauFacture } from "@/components/panneaux/PanneauFacture";
import { PanneauFiche } from "@/components/panneaux/PanneauFiche";
import { PanneauMotif } from "@/components/panneaux/PanneauMotif";
import { PanneauSeance } from "@/components/panneaux/PanneauSeance";
import { PanneauTemperament } from "@/components/panneaux/PanneauTemperament";
import { useEtat } from "@/etat/store";
import { CORPS, EMOS, FICHES, MOTIFS, TEMPS } from "@/lib/donnees";

/**
 * Le panneau de détail : une page entière posée par-dessus la liste, avec
 * un simple « ‹ Retour ». Pas de fenêtre modale rétrécie — une fiche se lit
 * en pleine page, et la liste attend derrière.
 */
export function Panneau() {
  const { detail, ferme, factures, bilan } = useEtat();
  const boite = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!detail) return;
    const surTouche = (e: KeyboardEvent) => {
      if (e.key === "Escape") ferme();
    };
    document.addEventListener("keydown", surTouche);
    // Le fond ne défile pas sous le panneau.
    const avant = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    boite.current?.focus();
    return () => {
      document.removeEventListener("keydown", surTouche);
      document.body.style.overflow = avant;
    };
  }, [detail, ferme]);

  if (!detail) return null;

  let contenu: React.ReactNode = null;

  switch (detail.type) {
    case "fiche": {
      const f = FICHES.find((x) => x.nom === detail.nom);
      contenu = f ? <PanneauFiche fiche={f} /> : null;
      break;
    }
    case "motif": {
      const s = MOTIFS.find((x) => x.sphere === detail.sphere);
      const m = s?.motifs.find((x) => x.motif === detail.motif);
      contenu = s && m ? <PanneauMotif sphere={s.sphere} motif={m} /> : null;
      break;
    }
    case "temperament": {
      const t = TEMPS.find((x) => x.nom === detail.nom);
      contenu = t ? <PanneauTemperament temperament={t} /> : null;
      break;
    }
    case "emotion": {
      const e = EMOS.find((x) => x.nom === detail.nom);
      contenu = e ? <PanneauEmotion emotion={e} /> : null;
      break;
    }
    case "corps": {
      const z = CORPS.find((x) => x.nom === detail.nom);
      contenu = z ? <PanneauCorps zone={z} /> : null;
      break;
    }
    case "seance": {
      const s = bilan.seances[detail.index];
      contenu = s ? <PanneauSeance seance={s} index={detail.index} /> : null;
      break;
    }
    case "facture": {
      const f = factures.find((x) => x.num === detail.num);
      contenu = f ? <PanneauFacture facture={f} /> : null;
      break;
    }
  }

  return (
    <div id="detail">
      <div
        className="fixed inset-0 z-40 animate-fondu"
        onClick={ferme}
        aria-hidden="true"
      />
      <div
        ref={boite}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        className="fixed inset-0 z-50 overflow-y-auto animate-monte outline-none"
      >
        <div className="max-w-[760px] mx-auto px-4 pb-[70px] bg-bg min-h-screen">
          <div className="sticky top-0 z-[2] bg-bg pt-3 pb-2.5 flex items-center gap-3">
            <button
              type="button"
              onClick={ferme}
              className="text-[14px] text-accent font-[560]"
            >
              ‹ Retour
            </button>
          </div>
          {contenu}
        </div>
      </div>
    </div>
  );
}
