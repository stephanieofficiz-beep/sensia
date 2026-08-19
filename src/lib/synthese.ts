import { VERIFS } from "@/lib/constantes";
import { eur, nombre } from "@/lib/texte";
import type { Bilan, Cabinet, CleTexte, Facture } from "@/lib/types";

/**
 * Assemble le bilan en un texte brut, prêt à être collé dans le dossier
 * de la praticienne. Rien n'est inventé : seuls les champs remplis sortent.
 */
export function synthese(b: Bilan): string {
  const L: string[] = [];

  L.push(
    "BILAN DE VITALITÉ" +
      (b.nom ? " — " + b.nom : "") +
      (b.date ? " — " + b.date : ""),
  );
  L.push("");

  if (b.telephone || b.email) {
    L.push("COORDONNÉES");
    if (b.telephone) L.push("Téléphone : " + b.telephone);
    if (b.email) L.push("E-mail : " + b.email);
    L.push("");
  }

  const sect = (titre: string, champs: [CleTexte, string][]) => {
    const lignes = champs
      .filter((c) => b[c[0]])
      .map((c) => c[1] + " : " + b[c[0]]);
    if (lignes.length) {
      L.push(titre);
      lignes.forEach((x) => L.push(x));
      L.push("");
    }
  };

  sect("CONTEXTE", [
    ["age", "Âge"],
    ["rythme", "Rythme de vie et de travail"],
    ["foyer", "Situation de vie"],
  ]);
  sect("SUIVI MÉDICAL", [
    ["suiviMed", "Suivi en cours"],
    ["antecedents", "Antécédents"],
    ["traitements", "Traitements en cours"],
    ["allergies", "Allergies et intolérances"],
  ]);
  sect("HYGIÈNE DE VIE", [
    ["sommeil", "Sommeil"],
    ["alimentation", "Alimentation"],
    ["hydratation", "Hydratation et boissons"],
    ["transit", "Digestion et transit"],
    ["activite", "Activité physique"],
    ["stimulants", "Tabac, écrans, autres"],
  ]);
  sect("CE QU'ELLE RESSENT", [
    ["energie", "Énergie sur la journée"],
    ["douleurs", "Douleurs ou gênes"],
  ]);
  sect("CONTEXTE DE VIE", [
    ["evenements", "Événements marquants"],
    ["soutiens", "Ses appuis"],
  ]);
  sect("CE QU'ELLE VIENT CHERCHER", [
    ["objectifs", "Ses attentes"],
    ["dejaEssaye", "Déjà essayé"],
  ]);

  if ((b.seances || []).length) {
    L.push("DÉROULÉ DES RENDEZ-VOUS PRÉCÉDENTS");
    b.seances.forEach((x, i) => {
      L.push("");
      L.push("· Rendez-vous " + (i + 1) + (x.date ? " — " + x.date : ""));
      if (x.motif) L.push("  Motif : " + x.motif);
      if (x.depuis) L.push("  Depuis : " + x.depuis);
      if (x.corpsRessenti) L.push("  Corps ressenti : " + x.corpsRessenti);
      if (x.application) L.push("  Conseils appliqués : " + x.application);
      if (x.verbatim) L.push("  Ses mots : " + x.verbatim);
      if (x.tempH || x.tempN)
        L.push("  Terrain : " + [x.tempH, x.tempN].filter(Boolean).join(" / "));
      if ((x.emos || []).length)
        L.push("  États repérés : " + x.emos.join(", "));
      if (x.pistes) L.push("  Pistes : " + x.pistes);
      if (x.orientation) L.push("  Orientation : " + x.orientation);
      if (x.suite) L.push("  À revoir : " + x.suite);
    });
    L.push("");
  }

  if (b.depuis || b.corpsRessenti || b.application) {
    L.push("DEPUIS LE DERNIER RENDEZ-VOUS");
    if (b.depuis) L.push("Ce qui s'est passé : " + b.depuis);
    if (b.corpsRessenti)
      L.push("État du corps, ce qu'elle a ressenti : " + b.corpsRessenti);
    if (b.application) L.push("Ce qui avait été retenu : " + b.application);
    L.push("");
  }

  if ((b.depotsListe || []).length) {
    L.push("DÉPÔTS ENTRE LES RENDEZ-VOUS");
    b.depotsListe.forEach((d) => {
      L.push("");
      L.push(
        "· " +
          d.type +
          (d.date ? " — " + d.date : "") +
          (d.fichier ? " (" + d.fichier + ")" : ""),
      );
      if (d.mots) L.push("  Ses mots : " + d.mots);
      if (d.retenu) L.push("  Ce que j'en retiens : " + d.retenu);
    });
    L.push("");
  }

  if (b.motif) {
    L.push("CE QUI L'AMÈNE AUJOURD'HUI");
    L.push(b.motif);
    L.push("");
  }
  if (b.verbatim) {
    L.push("SES MOTS");
    L.push(b.verbatim);
    L.push("");
  }
  if (b.tempH || b.tempN) {
    L.push("LECTURE DU TERRAIN");
    if (b.tempH) L.push("Constitution : " + b.tempH + " (dominante observée)");
    if (b.tempN) L.push("Système nerveux : " + b.tempN);
    L.push("");
  }
  if ((b.emos || []).length) {
    L.push("ÉTATS ÉMOTIONNELS REPÉRÉS");
    b.emos.forEach((x) => L.push("- " + x));
    L.push("");
  }
  if ((b.spheres || []).length) {
    L.push("SPHÈRES CONCERNÉES");
    b.spheres.forEach((x) => L.push("- " + x));
    L.push("");
  }

  L.push("POINTS DE VIGILANCE RELEVÉS");
  const coch = b.verifs || [];
  if (!coch.length) L.push("Aucun point relevé.");
  else
    VERIFS.forEach((g) => {
      const dedans = g.items.filter((o) => coch.includes(o.t));
      if (dedans.length)
        L.push(g.groupe + " : " + dedans.map((o) => o.t).join(", "));
    });
  L.push("");

  if (b.pistes) {
    L.push("PISTES RETENUES");
    L.push(b.pistes);
    L.push("");
  }
  if (b.orientation) {
    L.push("ORIENTATION");
    L.push(b.orientation);
    L.push("");
  }
  if (b.suite) {
    L.push("À REVOIR AU PROCHAIN RENDEZ-VOUS");
    L.push(b.suite);
    L.push("");
  }

  L.push("---");
  L.push("Bilan de vitalité — notes de travail de la praticienne.");
  L.push(
    "Ne constitue ni un diagnostic, ni un avis médical, ni une prescription.",
  );
  return L.join("\n");
}

/** La facture en texte brut — la version lisible à l'écran avant impression. */
export function factureTexte(x: Facture, c: Cabinet): string {
  const L: string[] = [];
  L.push("FACTURE N° " + x.num);
  L.push("");
  if (c.nom) L.push(c.nom);
  if (c.activite) L.push(c.activite);
  if (c.adresse) L.push(c.adresse);
  if (c.siret) L.push("SIRET : " + c.siret);
  L.push("");
  L.push("Client : " + (x.client || "—"));
  L.push("Date de la prestation : " + (x.dateP || "—"));
  L.push("");
  L.push("Désignation : " + x.prestation);
  L.push("Montant : " + eur(nombre(x.montant)));
  L.push("");
  if (c.mentionTVA) L.push(c.mentionTVA);
  L.push(
    x.payee
      ? "Facture acquittée — règlement par " + x.paiement + "."
      : "Facture en attente de règlement.",
  );
  L.push("");
  L.push(
    "Prestation de bien-être. Ne constitue ni un acte médical, ni un diagnostic, ni une prescription,",
  );
  L.push(
    "et n'est pas prise en charge par l'Assurance maladie. Certaines mutuelles proposent un forfait",
  );
  L.push("dédié aux médecines douces : cette facture peut leur être transmise.");
  return L.join("\n");
}
