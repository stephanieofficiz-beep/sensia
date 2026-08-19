"use client";

import { useState } from "react";

import { Champ } from "@/components/ui/champs";
import {
  Action,
  Compte,
  Groupe,
  NomCarte,
  ResumeCarte,
  Sortie,
  Sous,
} from "@/components/ui/primitives";
import { Anamnese } from "@/components/vues/Anamnese";
import { Pistes } from "@/components/vues/Pistes";
import { Seance } from "@/components/vues/Seance";
import { useEtat, type VueBilan as Vue } from "@/etat/store";
import { synthese } from "@/lib/synthese";

/** Les rendez-vous déjà clos, consultables sans quitter la page. */
function Historique() {
  const { bilan, ouvre } = useEtat();
  if (!bilan.seances.length) return null;

  return (
    <>
      <Groupe>Déroulé des rendez-vous précédents</Groupe>
      {/* Une pile continue plutôt que des cartes détachées : c'est un
          déroulé, et les rendez-vous se lisent à la suite. */}
      <div className="bg-surface border border-bord rounded-carte overflow-hidden">
        {bilan.seances.map((x, i) => (
          <button
            key={i}
            type="button"
            onClick={() => ouvre({ type: "seance", index: i })}
            className="block w-full text-left px-[15px] py-[13px] border-b border-bord last:border-b-0 hover:bg-bg"
          >
            <NomCarte className="text-[15px]">
              {x.date || `Rendez-vous ${i + 1}`}
            </NomCarte>
            <ResumeCarte>
              {(x.motif || x.verbatim || "").slice(0, 90) || "—"}
            </ResumeCarte>
          </button>
        ))}
      </div>
    </>
  );
}

/** Ce qui est affiché sous les boutons, s'il y a lieu. */
type Resultat = "pistes" | "synthese" | null;

/**
 * Le bilan de séance. Deux temps : l'anamnèse, remplie une fois, et les
 * notes de séance, reprises à chaque rendez-vous puis rangées dans le suivi.
 */
export function VueBilan() {
  const { bilan: b, setChamp, bilanVue, setBilanVue, cloreSeance } = useEtat();
  const [resultat, setResultat] = useState<Resultat>(null);
  const [copie, setCopie] = useState<"repos" | "fait" | "echec">("repos");
  const [avertissement, setAvertissement] = useState("");

  const anamnese = bilanVue === "anamnese";

  const clore = () => {
    if (cloreSeance()) {
      setAvertissement("");
      setResultat(null);
    } else {
      setAvertissement(
        "Notez au moins le motif ou ses mots avant de clore le rendez-vous.",
      );
    }
  };

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(synthese(b));
      setCopie("fait");
    } catch {
      setCopie("echec");
    }
    window.setTimeout(() => setCopie("repos"), 2500);
  };

  return (
    <div>
      <Compte>
        Aucune donnée enregistrée — tout disparaît si vous fermez la page.
      </Compte>

      <Sous<Vue>
        valeur={bilanVue}
        onChange={setBilanVue}
        options={[
          { cle: "anamnese", libelle: "Anamnèse — 1er rendez-vous" },
          { cle: "seance", libelle: "Notes de séance" },
        ]}
      />

      <Champ
        titre="Nom et prénom"
        valeur={b.nom}
        onChange={(v) => setChamp("nom", v)}
      />
      <Champ
        titre="Téléphone"
        valeur={b.telephone}
        onChange={(v) => setChamp("telephone", v)}
      />
      <Champ
        titre="E-mail"
        valeur={b.email}
        onChange={(v) => setChamp("email", v)}
      />
      <Champ
        titre="Date du rendez-vous"
        aide="jj/mm/aaaa"
        date="long"
        valeur={b.date}
        onChange={(v) => setChamp("date", v)}
      />

      <Historique />

      {anamnese ? <Anamnese /> : <Seance />}

      {anamnese ? null : (
        <>
          <Action onClick={() => setResultat("pistes")}>
            Proposer des pistes
          </Action>
          <Action secondaire onClick={clore}>
            Clore ce rendez-vous et le ranger dans le suivi
          </Action>
          {avertissement ? (
            <p className="text-[13.5px] text-alerte font-[560] mt-1.5">
              {avertissement}
            </p>
          ) : null}
        </>
      )}

      <Action onClick={() => setResultat("synthese")}>
        Assembler la synthèse
      </Action>

      {resultat === "pistes" ? <Pistes bilan={b} /> : null}

      {/* La synthèse est recalculée à chaque frappe : ce qui est affiché
          est toujours ce qui sera copié. */}
      {resultat === "synthese" ? (
        <>
          <Sortie>{synthese(b)}</Sortie>
          <Action secondaire onClick={copier}>
            {copie === "fait"
              ? "Copié"
              : copie === "echec"
                ? "Sélectionnez le texte ci-dessus pour le copier"
                : "Copier la synthèse"}
          </Action>
        </>
      ) : null}
    </div>
  );
}
