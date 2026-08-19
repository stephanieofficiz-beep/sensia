"use client";

import { Rien } from "@/components/ui/primitives";
import { useEtat } from "@/etat/store";
import { trouve } from "@/lib/recherche";
import { decoupe } from "@/lib/texte";

/**
 * Transforme une cellule de la base — « Lavande vraie, Menthe poivrée (pas
 * avant 6 ans), Basilic » — en jetons cliquables vers les fiches.
 *
 * Ce qui n'a pas de fiche reste affiché, inerte : la base dit parfois
 * autre chose qu'un nom de plante, et on ne l'escamote pas.
 */
export function Jetons({ cellule }: { cellule?: string }) {
  const { ouvre } = useEtat();
  const brut = (cellule || "").trim();

  if (!brut || brut === "—") return <Rien>Rien à proposer ici.</Rien>;

  // Une cellule qui commence par ÉCARTER est un avertissement, pas une liste.
  if (/^ÉCARTER/i.test(brut))
    return (
      <p className="text-[14.5px] text-alerte font-[560]">{brut}</p>
    );

  const items = decoupe(brut);
  if (!items.some((it) => trouve(it))) return <Rien>{brut}</Rien>;

  return (
    <div className="flex flex-wrap gap-[7px] mt-0.5">
      {items.map((it, i) => {
        const f = trouve(it);
        // Ce qui est entre parenthèses est une garde : « pas avant 6 ans ».
        const garde = it.match(/\((.*)\)/)?.[1];
        const base = it.replace(/\s*\(.*/, "").trim();

        if (!f)
          return (
            <span
              key={`${it}-${i}`}
              className="bg-surface border border-bord rounded-full px-[13px] py-[7px] text-[14px] text-texte-3 cursor-default"
            >
              {it}
            </span>
          );

        return (
          <button
            key={`${it}-${i}`}
            type="button"
            onClick={() => ouvre({ type: "fiche", nom: f.nom })}
            className="bg-surface border border-bord rounded-full px-[13px] py-[7px] text-[14px] hover:border-accent"
          >
            {base}
            {garde ? (
              <span className="text-alerte text-[12px]"> {garde}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/** Un bloc « titre + jetons », le motif le plus courant des panneaux. */
export function BlocJetons({
  titre,
  cellule,
}: {
  titre: string;
  cellule?: string;
}) {
  return (
    <div className="bg-surface border border-bord rounded-carte px-[18px] py-4 mb-2.5 shadow-douce">
      <h3 className="text-[12px] tracking-[0.055em] text-texte-3 font-semibold mb-[7px]">
        {titre}
      </h3>
      <Jetons cellule={cellule} />
    </div>
  );
}

/** Une liste de questions ouvertes — ce qu'on demande, pas ce qu'on conclut. */
export function BlocQuestions({
  titre,
  questions,
}: {
  titre: string;
  questions: string[];
}) {
  return (
    <div className="bg-surface border border-bord rounded-carte px-[18px] py-4 mb-2.5 shadow-douce">
      <h3 className="text-[12px] tracking-[0.055em] text-texte-3 font-semibold mb-[7px]">
        {titre}
      </h3>
      <ul className="liste-puces">
        {questions.map((q) => (
          <li key={q} className="text-[15px]">
            {q}
          </li>
        ))}
      </ul>
    </div>
  );
}
