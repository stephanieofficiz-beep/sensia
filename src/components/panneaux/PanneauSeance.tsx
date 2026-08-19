"use client";

import { Bloc, Compte, EnteteFiche } from "@/components/ui/primitives";
import type { Seance } from "@/lib/types";

/** Un rendez-vous archivé, en lecture seule. */
export function PanneauSeance({
  seance: x,
  index,
}: {
  seance: Seance;
  index: number;
}) {
  const terrain = [
    x.tempH ? "Constitution : " + x.tempH : "",
    x.tempN ? "Système nerveux : " + x.tempN : "",
  ]
    .filter(Boolean)
    .join(" — ");

  return (
    <>
      <EnteteFiche
        sur={<Compte className="mb-1.5">Rendez-vous {index + 1}</Compte>}
        titre={x.date || "Sans date"}
        resume={x.motif || undefined}
      />
      <Bloc titre="Ce qui s'était passé depuis" texte={x.depuis} />
      <Bloc
        titre="État du corps, ce qu'elle avait ressenti"
        texte={x.corpsRessenti}
      />
      <Bloc titre="Ce qui avait été retenu" texte={x.application} />
      <Bloc titre="Ses mots" texte={x.verbatim} />
      <Bloc titre="Lecture du terrain" texte={terrain} />
      <Bloc
        titre="États émotionnels repérés"
        texte={x.emos.length ? x.emos.join(", ") : ""}
      />
      <Bloc
        titre="Sphères concernées"
        texte={x.spheres.length ? x.spheres.join(", ") : ""}
      />
      <Bloc titre="Pistes retenues" texte={x.pistes} />
      <Bloc
        titre="Orientation conseillée"
        texte={x.orientation}
        ton="danger"
      />
      <Bloc titre="À revoir" texte={x.suite} />
    </>
  );
}
