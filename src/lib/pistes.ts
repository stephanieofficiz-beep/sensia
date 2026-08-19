import { ALERTES, VERIFS_PLATS } from "@/lib/constantes";
import { EMOS, FICHES, MOTIFS, TEMPS } from "@/lib/donnees";
import { classeFamille, photosensibilisante, trouve } from "@/lib/recherche";
import { decoupe, plat } from "@/lib/texte";
import type { Bilan, Fiche } from "@/lib/types";

export type Signal = { nom: string; ci: string[] };

export type Piste = {
  nom: string;
  fiche: Fiche | undefined;
  famille: string;
  classe: string;
  soleil: boolean;
  /** Nombre d'entrées cochées qui citent cette plante. */
  occurrences: number;
  /** Sphères, états et tempéraments d'où elle remonte. */
  origines: string[];
  /** Points de vigilance que sa fiche contredit. */
  heurts: Signal[];
};

export type ResultatPistes = {
  /** Vrai si le filtre a de quoi travailler : au moins un champ renseigné. */
  renseigne: boolean;
  signaux: Signal[];
  pistes: Piste[];
  /** « 6 en aromathérapie, 4 en phytothérapie » */
  repartition: string;
};

/** Au-delà, la liste cesse d'être lisible et redevient un catalogue. */
const MAX_PISTES = 16;

/**
 * Rassemble les plantes citées par ce qui a été coché en séance, les classe
 * par convergence, et confronte chacune aux points de vigilance relevés.
 *
 * Ce n'est pas un protocole : c'est un décompte de ce qui revient, à lire
 * avec la fiche complète de chaque plante.
 */
export function calculePistes(b: Bilan): ResultatPistes {
  const compte: Record<string, number> = {};
  const origines: Record<string, string[]> = {};

  const ajoute = (cell: string | undefined, source: string) => {
    const brut = (cell || "").trim();
    if (!brut || brut === "—") return;
    // Une cellule qui commence par ÉCARTER dit l'inverse d'une piste.
    if (brut.slice(0, 7).toUpperCase() === "ÉCARTER") return;
    decoupe(brut).forEach((it) => {
      const f = trouve(it);
      if (!f) return;
      compte[f.nom] = (compte[f.nom] || 0) + 1;
      origines[f.nom] = origines[f.nom] || [];
      if (!origines[f.nom].includes(source)) origines[f.nom].push(source);
    });
  };

  (b.spheres || []).forEach((sp) => {
    const s = MOTIFS.find((x) => x.sphere === sp);
    if (s)
      s.motifs.forEach((m) => {
        ajoute(m.he, sp);
        ajoute(m.plantes, sp);
      });
  });
  (b.emos || []).forEach((n) => {
    const e = EMOS.find((x) => x.nom === n);
    if (e) {
      ajoute(e.he, n);
      ajoute(e.plantes, n);
    }
  });
  [b.tempH, b.tempN].filter(Boolean).forEach((n) => {
    const t = TEMPS.find((x) => x.nom === n);
    if (t) {
      ajoute(t.he, n);
      ajoute(t.plantes, n);
    }
  });

  /* --- ce que le filtre de sécurité a pu repérer --- */

  const contexte = plat(
    [b.traitements, b.antecedents, b.allergies, b.suiviMed].join(" "),
  );
  const coches = b.verifs || [];
  const renseigne = contexte.trim().length > 0 || coches.length > 0;

  const signaux: Signal[] = [];
  ALERTES.forEach((a) => {
    if (a.sig.some((s) => contexte.includes(plat(s))))
      signaux.push({ nom: a.nom, ci: a.ci });
  });
  coches.forEach((t) => {
    const it = VERIFS_PLATS.find((x) => x.t === t);
    if (it && !signaux.some((s) => s.nom === it.t))
      signaux.push({ nom: it.t, ci: it.ci });
  });

  /* --- classement par convergence --- */

  const noms = Object.keys(compte).sort(
    (x, y) => compte[y] - compte[x] || x.localeCompare(y),
  );
  const retenus = noms.slice(0, MAX_PISTES);

  const pistes: Piste[] = retenus.map((n) => {
    const f = FICHES.find((x) => x.nom === n);
    const ci = plat(f ? f.ci : "");
    return {
      nom: n,
      fiche: f,
      famille: f ? f.famille : "—",
      classe: classeFamille(f),
      soleil: f ? photosensibilisante(f) : false,
      occurrences: compte[n],
      origines: origines[n] || [],
      heurts: signaux.filter((a) => a.ci.some((c) => ci.includes(plat(c)))),
    };
  });

  const parFamille: Record<string, number> = {};
  pistes.forEach((p) => {
    parFamille[p.famille] = (parFamille[p.famille] || 0) + 1;
  });
  const repartition = Object.keys(parFamille)
    .sort()
    .map((k) => parFamille[k] + " en " + k.toLowerCase())
    .join(", ");

  return { renseigne, signaux, pistes, repartition };
}
