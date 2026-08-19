import { FICHES, SYN } from "@/lib/donnees";
import { plat } from "@/lib/texte";
import type { Fiche } from "@/lib/types";

/**
 * Étend la requête avec le vocabulaire de la base : la praticienne tape
 * « insomnie », la base parle de « sommeil » et d'« endormissement ».
 */
export function requete(q: string): string {
  const base = plat(q).trim();
  if (!base) return "";
  let out = base;
  for (const [med, cible] of Object.entries(SYN)) {
    if (base.includes(plat(med))) out += " " + plat(cible);
  }
  return out;
}

/** Les mots d'une requête étendue, prêts à être comparés. */
export const motsDe = (q: string): string[] => q.split(/\s+/).filter(Boolean);

/** Vrai si l'un des mots de la requête se trouve dans le texte donné. */
export const correspond = (mots: string[], ...champs: (string | undefined)[]) =>
  mots.length === 0 || mots.some((w) => plat(champs.join(" ")).includes(w));

/** Le texte d'une fiche sur lequel porte la recherche. */
export const colle = (f: Fiche): string =>
  plat(
    [f.nom, f.latin, f.indications, f.proprietes, f.identification].join(" "),
  );

/**
 * Retrouve la fiche désignée par une cellule de la base.
 * Les cellules écrivent « Menthe poivrée (pas avant 6 ans) » ou un nom
 * abrégé : on tolère la garde entre parenthèses et le préfixe commun.
 */
export function trouve(nom: string): Fiche | null {
  const n = plat(nom).replace(/\(.*/, "").trim();
  if (!n || n === "—") return null;
  return (
    FICHES.find((f) => plat(f.nom) === n) ||
    FICHES.find((f) => plat(f.nom).startsWith(n) || n.startsWith(plat(f.nom))) ||
    null
  );
}

/** La classe de couleur d'une famille — une teinte par discipline. */
export function classeFamille(f: Fiche | null | undefined): string {
  const n = f ? f.famille : "";
  switch (n) {
    case "Aromathérapie":
      return "aroma";
    case "Phytothérapie":
      return "phyto";
    case "Gemmothérapie":
      return "gemmo";
    case "Fleurs de Bach":
      return "bach";
    case "Homéopathie":
      return "homeo";
    case "Micronutrition":
      return "micro";
    case "Vitamines":
      return "vita";
    case "Compléments nutritionnels":
      return "compl";
    case "Huiles végétales & hydrolats":
      return "support";
    default:
      return "phyto";
  }
}

/** Vrai si la fiche porte un avertissement de photosensibilisation. */
export const photosensibilisante = (f: Fiche): boolean =>
  (f.photo || "").trim().toUpperCase().startsWith("OUI");
