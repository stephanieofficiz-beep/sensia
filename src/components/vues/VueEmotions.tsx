"use client";

import { useState } from "react";

import {
  Carte,
  Compte,
  NomCarte,
  ResumeCarte,
  Sous,
  Vide,
} from "@/components/ui/primitives";
import { useEtat } from "@/etat/store";
import { CORPS, EMOS } from "@/lib/donnees";
import { motsDe, requete } from "@/lib/recherche";
import { plat } from "@/lib/texte";

type Angle = "emotions" | "corps";

/**
 * Deux entrées vers la même matière : par ce que la personne ressent, ou
 * par l'endroit du corps qu'elle désigne.
 */
export function VueEmotions() {
  const { q, ouvre } = useEtat();
  const [angle, setAngle] = useState<Angle>("emotions");
  const mots = motsDe(requete(q));

  const bascule = (
    <Sous<Angle>
      valeur={angle}
      onChange={setAngle}
      options={[
        { cle: "emotions", libelle: "Par l’émotion" },
        { cle: "corps", libelle: "Par le corps" },
      ]}
    />
  );

  if (angle === "emotions") {
    const liste = EMOS.filter(
      (e) =>
        !mots.length ||
        mots.some((w) =>
          plat(`${e.nom} ${e.resume} ${e.mots} ${e.corps}`).includes(w),
        ),
    );

    if (!liste.length)
      return (
        <>
          {bascule}
          <Vide
            titre="Aucun état ne correspond"
            texte="Cherchez avec les mots de la personne."
          />
        </>
      );

    return (
      <>
        {bascule}
        <Compte>Dix états — la couche que vous écrivez vous-même</Compte>
        {liste.map((e) => (
          <Carte
            key={e.nom}
            onClick={() => ouvre({ type: "emotion", nom: e.nom })}
          >
            <NomCarte>{e.nom}</NomCarte>
            <ResumeCarte>{e.resume}</ResumeCarte>
          </Carte>
        ))}
      </>
    );
  }

  const liste = CORPS.filter(
    (x) =>
      !mots.length ||
      mots.some((w) =>
        plat(`${x.nom} ${x.resume} ${x.mots} ${x.observe}`).includes(w),
      ),
  );

  if (!liste.length)
    return (
      <>
        {bascule}
        <Vide
          titre="Aucune zone ne correspond"
          texte="Cherchez avec les mots de la personne : « boule », « bloqué », « ça serre »."
        />
      </>
    );

  return (
    <>
      {bascule}
      <Compte>
        Quinze entrées — le corps comme porte d’entrée, jamais comme verdict
      </Compte>
      {liste.map((x) => (
        <Carte key={x.nom} onClick={() => ouvre({ type: "corps", nom: x.nom })}>
          <NomCarte>{x.nom}</NomCarte>
          <ResumeCarte>{x.resume}</ResumeCarte>
        </Carte>
      ))}
    </>
  );
}
