"use client";

import { BlocJetons } from "@/components/panneaux/Jetons";
import { BlocEmotion } from "@/components/panneaux/blocs";
import {
  Avis,
  Bloc,
  EnteteFiche,
  Etiquettes,
  Puce,
} from "@/components/ui/primitives";
import type { Temperament } from "@/lib/types";

const QUESTIONS = [
  "Comment ce tempérament se présente-t-il émotionnellement en cabinet ?",
  "Quelle est sa manière habituelle de gérer une contrariété ?",
  "Quelles questions ouvertes lui poser en premier ?",
  "Quelle image pédagogique lui parle le mieux ?",
];

export function PanneauTemperament({
  temperament: t,
}: {
  temperament: Temperament;
}) {
  const teinte =
    t.famille === "Tempérament hippocratique" ? "hippo" : "neuro";

  return (
    <>
      <EnteteFiche
        sur={
          <Etiquettes className="mt-0 mb-2">
            <Puce teinte={teinte}>{t.famille}</Puce>
          </Etiquettes>
        }
        titre={t.nom}
        resume={t.resume}
      />
      <Bloc titre="Morphologie et observation" texte={t.morphologie} />
      <Bloc titre="Fonctionnement" texte={t.fonctionnement} />
      <Bloc titre="Points forts" texte={t.forces} />
      <Bloc titre="Points de vigilance" texte={t.vigilance} />
      <Bloc titre="Besoins en hygiène de vie" texte={t.besoins} />
      <Bloc titre="Orientations alimentaires" texte={t.alimentation} />
      <BlocJetons titre="Plantes du terrain" cellule={t.plantes} />
      <BlocJetons titre="Huiles essentielles du terrain" cellule={t.he} />
      <BlocEmotion questions={QUESTIONS} />
      <Bloc titre="Limites et orientation" texte={t.limites} ton="danger" />
      <Avis>
        Les types purs n&apos;existent pas : on observe une dominante et des
        secondaires, et une personne peut changer de dominante au fil de sa vie.
        Les deux séries se superposent — une même personne peut être nerveuse et
        dystonique. Grille d&apos;observation, jamais un diagnostic.
      </Avis>
    </>
  );
}
