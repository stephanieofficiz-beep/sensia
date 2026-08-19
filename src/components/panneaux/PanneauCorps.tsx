"use client";

import { BlocJetons, BlocQuestions } from "@/components/panneaux/Jetons";
import { BlocEmotion } from "@/components/panneaux/blocs";
import {
  Bloc,
  EnteteFiche,
  Etiquettes,
  Puce,
  Regle,
} from "@/components/ui/primitives";
import type { ZoneCorps } from "@/lib/types";

const QUESTIONS = [
  "Qu'est-ce qui revient chez les personnes qui vous décrivent cette zone ?",
  "Quelle question ouvrez-vous en premier ?",
  "Quelle image pédagogique employez-vous ici ?",
  "Quelle pierre du sac à dos correspond, le cas échéant ?",
];

export function PanneauCorps({ zone }: { zone: ZoneCorps }) {
  return (
    <>
      <EnteteFiche
        sur={
          <Etiquettes className="mt-0 mb-2">
            <Puce teinte="indigo">Entrée par le corps</Puce>
          </Etiquettes>
        }
        titre={zone.nom}
        resume={zone.resume}
      />
      <Bloc titre="Comment la personne le dit" texte={zone.mots} />
      <Bloc titre="Ce que l'on observe" texte={zone.observe} />
      <BlocQuestions titre="Questions ouvertes" questions={zone.questions} />
      <Bloc titre="Pistes d'accompagnement" texte={zone.pistes} />
      <BlocJetons titre="Plantes du terrain" cellule={zone.plantes} />
      <BlocJetons titre="Huiles essentielles" cellule={zone.he} />
      <Bloc
        titre="États émotionnels souvent décrits en même temps"
        texte={zone.emotions}
      />
      <BlocEmotion questions={QUESTIONS} titre="Votre lecture" />
      <Bloc titre="Quand orienter" texte={zone.orienter} ton="danger" />
      <Regle>
        Une zone du corps est une porte d&apos;entrée, jamais une explication.
        On observe des concomitances, on n&apos;affirme aucune cause — et la
        lecture émotionnelle vient toujours après l&apos;orientation médicale,
        jamais à sa place.
      </Regle>
    </>
  );
}
