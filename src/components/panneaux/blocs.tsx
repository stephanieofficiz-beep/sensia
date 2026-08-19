"use client";

import { useState } from "react";

import { CadreBloc, TitreBloc } from "@/components/ui/primitives";
import { useEtat } from "@/etat/store";
import { PROFESSIONS_PLATES } from "@/lib/constantes";
import { FICHES, MOTIFS } from "@/lib/donnees";
import { plat } from "@/lib/texte";
import type { Fiche, Produit } from "@/lib/types";

/* -------------------------------------------------------------------------
   Lecture émotionnelle — la couche que la praticienne écrit elle-même,
   et la seule réservée aux abonnés.
   ------------------------------------------------------------------------- */

const QUESTIONS_PAR_DEFAUT = [
  "Chez quel type de personne cela revient-il dans votre pratique ?",
  "Quel état intérieur accompagne le plus souvent ce motif ?",
  "Quelles questions ouvertes poser à ce moment-là ?",
  "Quelle image pédagogique employez-vous pour l'expliquer ?",
];

export function BlocEmotion({
  questions,
  titre = "Lecture émotionnelle",
}: {
  questions?: string[];
  titre?: string;
}) {
  const { decouverte } = useEtat();
  const liste = questions ?? QUESTIONS_PAR_DEFAUT;

  const corps = (
    <ul className="liste-puces">
      {liste.map((x) => (
        <li key={x} className="text-[15px] text-indigo-texte">
          {x}
        </li>
      ))}
    </ul>
  );

  if (decouverte) {
    return (
      <CadreBloc ton="emotion" className="relative">
        <TitreBloc ton="emotion">{titre}</TitreBloc>
        <div
          className="blur-[6px] opacity-30 select-none pointer-events-none"
          aria-hidden="true"
        >
          <p className="text-[15px] text-indigo-texte">
            Le besoin d&apos;apaiser ce qui n&apos;a pas pu se dire.
          </p>
          {corps}
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-center p-3.5">
          <div className="bg-surface border border-bord rounded-carte px-[18px] py-3.5 max-w-[40ch] shadow-pastille">
            <b className="block text-[11.5px] tracking-[0.09em] uppercase text-indigo font-[640]">
              Réservé aux abonnés
            </b>
            <span className="block text-[14.5px] text-texte font-normal leading-[1.6] mt-[5px]">
              La lecture émotionnelle, les questions ouvertes associées et les
              outils de séance.
            </span>
          </div>
        </div>
      </CadreBloc>
    );
  }

  return (
    <CadreBloc ton="emotion">
      <TitreBloc ton="emotion">{titre}</TitreBloc>
      <p className="text-[15px] text-indigo-texte">
        <em>À compléter — cette section n&apos;appartient qu&apos;à vous.</em>
      </p>
      {corps}
    </CadreBloc>
  );
}

/* -------------------------------------------------------------------------
   Associations — ce avec quoi la plante se marie
   ------------------------------------------------------------------------- */

export function BlocAssoc({ fiche }: { fiche: Fiche }) {
  const { ouvre } = useEtat();
  if (!fiche.assoc) return null;

  const titre =
    fiche.famille === "Aromathérapie"
      ? "Support conseillé et synergie"
      : fiche.famille === "Huiles végétales & hydrolats"
        ? "Huiles essentielles associées"
        : "Associations";

  // Les noms cités dans le texte libre qui correspondent à une autre fiche.
  const liens: string[] = [];
  const assoc = plat(fiche.assoc);
  FICHES.forEach((x) => {
    if (x.nom === fiche.nom) return;
    const cle = plat(x.nom.replace(/\s*\(.*/, "").trim());
    if (cle.length > 4 && assoc.includes(cle)) liens.push(x.nom);
  });

  return (
    <div className="bg-support-fond border border-transparent rounded-carte px-[18px] py-4 mb-2.5 shadow-douce">
      <h3 className="text-[12px] tracking-[0.055em] text-support font-semibold mb-[7px]">
        {titre}
      </h3>
      <p className="text-[15px] text-support">{fiche.assoc}</p>
      {liens.length ? (
        <div className="flex flex-wrap gap-[7px] mt-[9px]">
          {liens.slice(0, 5).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => ouvre({ type: "fiche", nom: n })}
              className="bg-surface border border-bord rounded-full px-[13px] py-[7px] text-[14px] hover:border-accent"
            >
              {n}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------
   Correspondances produits
   ------------------------------------------------------------------------- */

function parLabo(produits: (Produit & { perso?: boolean })[]) {
  const m: Record<string, (Produit & { perso?: boolean })[]> = {};
  produits.forEach((p) => {
    (m[p.labo] = m[p.labo] || []).push(p);
  });
  return m;
}

const LABEL_LABO =
  "text-[11px] tracking-[0.1em] uppercase text-indigo font-[640] mb-[5px]";

export function BlocProduits({ fiche }: { fiche: Fiche }) {
  const { produitsPerso, ajouteProduit, retireProduit } = useEtat();
  const [labo, setLabo] = useState("");
  const [nom, setNom] = useState("");

  const perso = produitsPerso[fiche.nom] || [];
  const tout = [
    ...(fiche.produits || []),
    ...perso.map((p) => ({ ...p, perso: true })),
  ];
  const labos = parLabo(tout);

  const ajoute = () => {
    if (!nom.trim()) return;
    ajouteProduit(fiche.nom, {
      labo: labo.trim() || "Mes références",
      nom: nom.trim(),
    });
    setLabo("");
    setNom("");
  };

  const saisie =
    "w-full bg-surface border border-bord rounded-carte px-[13px] py-[11px] " +
    "text-[15.5px] text-texte leading-[1.55] placeholder:text-texte-3";

  return (
    <CadreBloc>
      <TitreBloc>Correspondances produits</TitreBloc>
      {tout.length ? (
        Object.keys(labos)
          .sort()
          .map((l) => (
            <div key={l} className="mb-2.5">
              <div className={LABEL_LABO}>{l}</div>
              {labos[l].map((p) => (
                <div key={p.nom} className="text-[14.5px] py-[3px]">
                  · {p.nom}
                  {p.perso ? (
                    <button
                      type="button"
                      onClick={() => retireProduit(fiche.nom, p.nom)}
                      className="text-[12px] text-alerte ml-1.5"
                    >
                      retirer
                    </button>
                  ) : null}
                </div>
              ))}
            </div>
          ))
      ) : (
        <p className="text-[14.5px] text-texte-3">
          Aucune correspondance enregistrée. Ajoutez les références que vous
          utilisez.
        </p>
      )}

      <div className="mt-2.5">
        <input
          type="text"
          value={labo}
          onChange={(e) => setLabo(e.target.value)}
          placeholder="Laboratoire"
          className={saisie}
        />
      </div>
      <div className="mt-3.5 mb-2">
        <input
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          placeholder="Nom du produit et forme"
          className={saisie}
        />
      </div>
      <button
        type="button"
        onClick={ajoute}
        className="bg-transparent text-accent border border-bord rounded-carte px-5 py-[13px] text-[15px] font-[560] w-full"
      >
        Ajouter une référence
      </button>
      <p className="text-[12.5px] text-texte-3 mt-2.5">
        Vos références restent sur cet appareil. Aucun prix n&apos;est
        enregistré : ils changent trop souvent pour être fiables.
      </p>
    </CadreBloc>
  );
}

/** Les complexes proposés pour une sphère entière. */
export function BlocProduitsSphere({ sphere }: { sphere: string }) {
  const sp = MOTIFS.find((x) => x.sphere === sphere);
  const l = sp?.produits || [];
  if (!l.length) return null;

  const labos: Record<string, string[]> = {};
  l.forEach((p) => {
    (labos[p.labo] = labos[p.labo] || []).push(p.nom);
  });

  return (
    <CadreBloc>
      <TitreBloc>Correspondances produits — complexes</TitreBloc>
      {Object.keys(labos)
        .sort()
        .map((k) => (
          <div key={k} className="mb-2">
            <div className={LABEL_LABO}>{k}</div>
            {labos[k].map((x) => (
              <div key={x} className="text-[14.5px] py-[3px]">
                · {x}
              </div>
            ))}
          </div>
        ))}
      <p className="text-[12.5px] text-alerte mt-2">
        Un complexe réunit plusieurs plantes : le filtre de sécurité ne peut pas
        le vérifier automatiquement. Lisez sa composition avant de le conseiller
        — les contre-indications de chaque plante s&apos;additionnent.
      </p>
    </CadreBloc>
  );
}

/* -------------------------------------------------------------------------
   Vers qui orienter — le réseau, rappelé au moment utile
   ------------------------------------------------------------------------- */

export function ContactsPourFiche({ fiche }: { fiche: Fiche }) {
  const { contacts } = useEtat();

  // Les professions nommées par le champ « limites et orientation ».
  const texte = plat(fiche.limites || "");
  const vises = PROFESSIONS_PLATES.filter((o) =>
    o.cles.some((c) => texte.includes(plat(c))),
  ).map((o) => o.t);
  if (!vises.length) return null;

  const trouves = contacts.filter((c) => vises.includes(c.profession));

  return (
    <CadreBloc>
      <TitreBloc>Vers qui orienter</TitreBloc>
      {trouves.length ? (
        trouves.map((c, i) => (
          <div key={`${c.nom}-${i}`} className="py-[5px] text-[15px]">
            <strong>{c.nom}</strong> — {c.profession}
            {c.tel ? ` · ${c.tel}` : ""}
          </div>
        ))
      ) : (
        <p className="text-[15px] text-texte-3">
          Cette fiche renvoie vers : {vises.join(", ")}. Aucun contact
          correspondant dans votre réseau — ajoutez-les depuis l&apos;onglet
          Réseau.
        </p>
      )}
    </CadreBloc>
  );
}
