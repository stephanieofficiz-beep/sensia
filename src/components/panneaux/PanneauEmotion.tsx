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
import type { Emotion } from "@/lib/types";

const QUESTIONS = [
  "Chez quel tempérament cet état revient-il le plus souvent ?",
  "Qu'est-ce que vous percevez, vous, quand la personne en parle ?",
  "Quelle question ouvrez-vous en premier ?",
  "Quelle image pédagogique lui parle ?",
  "Quelle pierre est nommée, et à quel moment peut-elle sortir ?",
];

export function PanneauEmotion({ emotion: e }: { emotion: Emotion }) {
  return (
    <>
      <EnteteFiche
        sur={
          <Etiquettes className="mt-0 mb-2">
            <Puce teinte="indigo">État émotionnel</Puce>
          </Etiquettes>
        }
        titre={e.nom}
        resume={e.resume}
      />
      <Bloc titre="Comment la personne le dit" texte={e.mots} />
      <Bloc titre="Ce que l'on observe" texte={e.corps} />
      <BlocQuestions titre="Questions ouvertes" questions={e.questions} />
      <Bloc titre="Pistes d'accompagnement" texte={e.pistes} />
      <BlocJetons titre="Plantes du terrain" cellule={e.plantes} />
      <BlocJetons titre="Huiles essentielles" cellule={e.he} />
      {e.tradition ? (
        <Bloc titre="Cadre traditionnel" texte={e.tradition} />
      ) : null}
      <BlocEmotion questions={QUESTIONS} titre="Votre lecture" />
      <Bloc titre="Quand orienter" texte={e.orienter} ton="danger" />
      <Regle>
        La dimension émotionnelle s&apos;explore, elle ne se conclut jamais. On
        propose une piste, on ne délivre pas un verdict — et un symptôme
        physique reste un symptôme physique : la lecture émotionnelle vient
        après l&apos;orientation médicale, jamais à sa place.
      </Regle>
    </>
  );
}
