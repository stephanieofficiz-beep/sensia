"use client";

import {
  Carte,
  Etiquettes,
  NomCarte,
  Puce,
  ResumeCarte,
  TitreSphere,
  Vide,
} from "@/components/ui/primitives";
import { useEtat } from "@/etat/store";
import { TEMPS } from "@/lib/donnees";
import { motsDe, requete } from "@/lib/recherche";
import { plat } from "@/lib/texte";

const TITRE_FAMILLE: Record<string, string> = {
  "Tempérament hippocratique":
    "Constitution — les quatre tempéraments hippocratiques",
  "Tempérament neurologique":
    "Système nerveux autonome — les quatre tempéraments neurologiques",
};

/** Les deux grilles de lecture du terrain, qui se superposent. */
export function VueTerrain() {
  const { q, ouvre } = useEtat();
  const mots = motsDe(requete(q));

  const liste = TEMPS.filter(
    (t) =>
      !mots.length ||
      mots.some((w) =>
        plat(
          `${t.nom} ${t.resume} ${t.fonctionnement} ${t.morphologie} ${t.vigilance}`,
        ).includes(w),
      ),
  );

  if (!liste.length)
    return (
      <Vide
        titre="Aucun tempérament ne correspond"
        texte="Essayez un signe observé : teint, morphologie, sommeil, digestion."
      />
    );

  let famille = "";

  return (
    <>
      {liste.map((t) => {
        const nouvelle = t.famille !== famille;
        if (nouvelle) famille = t.famille;
        const hippo = t.famille === "Tempérament hippocratique";
        return (
          <div key={t.nom}>
            {nouvelle ? (
              <TitreSphere>{TITRE_FAMILLE[t.famille] ?? t.famille}</TitreSphere>
            ) : null}
            <Carte onClick={() => ouvre({ type: "temperament", nom: t.nom })}>
              <NomCarte>{t.nom}</NomCarte>
              <ResumeCarte>{t.resume}</ResumeCarte>
              <Etiquettes>
                <Puce teinte={hippo ? "hippo" : "neuro"}>{t.famille}</Puce>
              </Etiquettes>
            </Carte>
          </div>
        );
      })}
    </>
  );
}
