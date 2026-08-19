"use client";

import {
  Carte,
  Compte,
  Etiquettes,
  LatinCarte,
  NomCarte,
  Puce,
  Vide,
} from "@/components/ui/primitives";
import { useEtat } from "@/etat/store";
import { FICHES } from "@/lib/donnees";
import {
  classeFamille,
  colle,
  motsDe,
  photosensibilisante,
  requete,
} from "@/lib/recherche";

/** Les fiches de plantes, huiles et compléments. */
export function VueFiches() {
  const { q, ouvre } = useEtat();
  const mots = motsDe(requete(q));

  const liste = FICHES.filter(
    (f) => !mots.length || mots.some((w) => colle(f).includes(w)),
  );

  if (!liste.length)
    return (
      <Vide
        titre="Aucune fiche ne correspond"
        texte="Vérifiez l'orthographe, ou cherchez par indication."
      />
    );

  const parFamille: Record<string, number> = {};
  liste.forEach((f) => {
    parFamille[f.famille] = (parFamille[f.famille] || 0) + 1;
  });
  const detail = Object.keys(parFamille)
    .sort()
    .map((k) => parFamille[k] + " en " + k.toLowerCase())
    .join(" · ");

  return (
    <>
      <Compte>
        {liste.length} fiche{liste.length > 1 ? "s" : ""} — {detail}
      </Compte>
      {liste.map((f) => (
        <Carte key={f.nom} onClick={() => ouvre({ type: "fiche", nom: f.nom })}>
          <NomCarte>{f.nom}</NomCarte>
          <LatinCarte>{f.latin}</LatinCarte>
          <Etiquettes>
            <Puce teinte={classeFamille(f)}>{f.famille}</Puce>
            {photosensibilisante(f) ? (
              <Puce teinte="soleil">Photosensibilisante</Puce>
            ) : null}
          </Etiquettes>
        </Carte>
      ))}
    </>
  );
}
