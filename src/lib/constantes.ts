import type { Onglet } from "@/lib/types";

/* -------------------------------------------------------------------------
   Navigation
   ------------------------------------------------------------------------- */

export type Route = { onglet: Onglet; chemin: string; libelle: string };

/** L'ordre des onglets est celui de la barre de navigation. */
export const ROUTES: Route[] = [
  { onglet: "bilan", chemin: "/", libelle: "Bilan" },
  { onglet: "motifs", chemin: "/motifs", libelle: "Motifs" },
  { onglet: "fiches", chemin: "/plantes", libelle: "Plantes & huiles" },
  { onglet: "terrain", chemin: "/terrain", libelle: "Terrain" },
  { onglet: "emotions", chemin: "/emotions", libelle: "Émotions" },
  { onglet: "reseau", chemin: "/reseau", libelle: "Réseau" },
  { onglet: "compta", chemin: "/facturation", libelle: "Facturation" },
];

/** Les deux onglets de saisie pure : la recherche n'y a rien à filtrer. */
export const SANS_RECHERCHE: Onglet[] = ["bilan", "compta"];

export function ongletDeChemin(chemin: string): Onglet {
  const r = ROUTES.find((x) => x.chemin === chemin);
  return r ? r.onglet : "bilan";
}

/* -------------------------------------------------------------------------
   Points de vigilance — la grille cochée en séance.
   `ci` liste les fragments recherchés dans le champ contre-indications
   d'une fiche : c'est ce qui déclenche l'avertissement sur une piste.
   ------------------------------------------------------------------------- */

export type PointVerif = { t: string; ci: string[] };
export type GroupeVerif = { groupe: string; items: PointVerif[] };

export const VERIFS: GroupeVerif[] = [
  {
    groupe: "Grossesse et allaitement",
    items: [
      { t: "Grossesse en cours", ci: ["grossesse"] },
      { t: "Projet de grossesse", ci: ["grossesse"] },
      { t: "Allaitement", ci: ["allaitement"] },
    ],
  },
  {
    groupe: "Gynécologie",
    items: [
      {
        t: "Antécédent de cancer hormonodépendant",
        ci: ["hormonodependant", "strog", "hormonal"],
      },
      {
        t: "Fibrome, endométriose ou mastose",
        ci: ["hormonodependant", "strog", "fibrome", "endometriose", "mastose"],
      },
      { t: "Contraception hormonale", ci: ["contracept"] },
      { t: "Traitement hormonal substitutif", ci: ["hormonal", "strog"] },
    ],
  },
  {
    groupe: "Cardiologie",
    items: [
      { t: "Hypertension artérielle", ci: ["hypertension", "tension"] },
      {
        t: "Traitement pour le cœur",
        ci: [
          "cardiaque",
          "coeur",
          "digitalique",
          "betabloquant",
          "antihypertenseur",
        ],
      },
      {
        t: "Traitement anticoagulant ou antiagrégant",
        ci: ["anticoagulant", "coagulation", "salicyl", "aspirine"],
      },
      { t: "Trouble du rythme connu", ci: ["rythme", "cardiaque"] },
    ],
  },
  {
    groupe: "Neurologie et santé mentale",
    items: [
      {
        t: "Antidépresseur, anxiolytique ou somnifère",
        ci: [
          "serotonin",
          "antidepresseur",
          "psychotrope",
          "sedatif",
          "hypnotique",
          "anxiolytique",
        ],
      },
      {
        t: "Épilepsie ou antécédent convulsif",
        ci: ["convulsi", "epilep"],
      },
      { t: "Trouble bipolaire", ci: ["bipolaire", "humeur"] },
    ],
  },
  {
    groupe: "Endocrinologie",
    items: [
      { t: "Traitement thyroïdien", ci: ["thyroid"] },
      { t: "Diabète traité", ci: ["diabet", "hypoglyc"] },
    ],
  },
  {
    groupe: "Rein, foie et voies biliaires",
    items: [
      { t: "Insuffisance rénale", ci: ["renale", "rein"] },
      { t: "Pathologie hépatique", ci: ["hepatique", "foie"] },
      { t: "Calculs biliaires ou rénaux", ci: ["calcul", "biliaire"] },
    ],
  },
  {
    groupe: "Digestif et respiratoire",
    items: [
      {
        t: "Ulcère gastrique ou reflux",
        ci: ["ulcere", "gastrique", "estomac"],
      },
      { t: "Asthme", ci: ["asthm"] },
    ],
  },
  {
    groupe: "Allergies",
    items: [
      {
        t: "Allergie à l'aspirine ou aux salicylés",
        ci: ["salicyl", "aspirine"],
      },
      { t: "Allergie aux Astéracées", ci: ["asteracee"] },
      { t: "Allergie aux Apiacées", ci: ["apiacee"] },
    ],
  },
  {
    groupe: "Âge et situation",
    items: [
      { t: "Enfant de moins de 6 ans", ci: ["6 ans", "3 ans", "enfant"] },
      { t: "Enfant de 6 à 12 ans", ci: ["12 ans", "enfant"] },
      { t: "Adolescent", ci: ["12 ans", "enfant"] },
      { t: "Personne âgée ou polymédiquée", ci: ["personne agee"] },
    ],
  },
];

export const VERIFS_PLATS: PointVerif[] = VERIFS.reduce<PointVerif[]>(
  (a, g) => a.concat(g.items),
  [],
);

/* -------------------------------------------------------------------------
   Signaux lus dans le texte libre de l'anamnèse.
   Le filtre ne voit que ce qui est écrit : ces mots sont sa seule entrée.
   ------------------------------------------------------------------------- */

export type Alerte = { sig: string[]; ci: string[]; nom: string };

export const ALERTES: Alerte[] = [
  {
    sig: ["enceinte", "grossesse", "gestation"],
    ci: ["grossesse"],
    nom: "grossesse",
  },
  { sig: ["allaite", "allaitement"], ci: ["allaitement"], nom: "allaitement" },
  {
    sig: [
      "anticoagulant",
      "avk",
      "previscan",
      "xarelto",
      "eliquis",
      "aspirine",
      "kardegic",
      "coagulation",
    ],
    ci: ["anticoagulant", "coagulation", "salicyl", "aspirine"],
    nom: "anticoagulant ou salicylés",
  },
  {
    sig: [
      "antidepresseur",
      "sertraline",
      "fluoxetine",
      "paroxetine",
      "escitalopram",
      "venlafaxine",
      "triptan",
      "tramadol",
      "psychotrope",
    ],
    ci: ["serotonin", "antidepresseur", "psychotrope", "sedatif"],
    nom: "traitement sérotoninergique",
  },
  {
    sig: [
      "contraception",
      "pilule",
      "contraceptif",
      "implant hormonal",
      "sterilet hormonal",
    ],
    ci: ["contracept"],
    nom: "contraception hormonale",
  },
  {
    sig: ["thyroide", "levothyrox", "hypothyro", "hyperthyro"],
    ci: ["thyroid"],
    nom: "sphère thyroïdienne",
  },
  {
    sig: ["hypertension", "hta", "tension elevee"],
    ci: ["hypertension", "tension"],
    nom: "hypertension",
  },
  {
    sig: ["epilepsie", "convulsi"],
    ci: ["convulsi", "epilep"],
    nom: "antécédent convulsif",
  },
  { sig: ["asthme", "asthmatique"], ci: ["asthm"], nom: "asthme" },
  {
    sig: ["calcul", "lithiase", "vesicule", "biliaire"],
    ci: ["calcul", "biliaire"],
    nom: "calculs ou voies biliaires",
  },
  {
    sig: [
      "cancer",
      "hormonodependant",
      "fibrome",
      "endometriose",
      "mastose",
    ],
    ci: ["hormonodependant", "strog", "hormonal"],
    nom: "terrain hormonodépendant",
  },
  {
    sig: ["ulcere", "gastrite", "reflux"],
    ci: ["ulcere", "gastrique", "estomac"],
    nom: "estomac fragile",
  },
  {
    sig: ["insuffisance renale", "renale", "rein"],
    ci: ["renale", "rein"],
    nom: "sphère rénale",
  },
  {
    sig: ["hepatique", "cirrhose", "hepatite"],
    ci: ["hepatique", "foie"],
    nom: "sphère hépatique",
  },
  {
    sig: ["diabete", "diabetique", "metformine"],
    ci: ["diabet", "hypoglyc"],
    nom: "diabète",
  },
];

/* -------------------------------------------------------------------------
   Réseau
   `cles` : les mots du champ « limites et orientation » d'une fiche qui
   désignent cette profession. C'est ce qui fait remonter vos contacts
   au bon endroit, au moment où l'orientation est indiquée.
   ------------------------------------------------------------------------- */

export type Profession = { t: string; cles: string[] };
export type GroupeProfession = { g: string; items: Profession[] };

export const PROFESSIONS: GroupeProfession[] = [
  {
    g: "Orientation santé",
    items: [
      {
        t: "Médecin traitant",
        cles: ["medecin traitant", "avis medical", "orientation medicale"],
      },
      { t: "Pharmacien", cles: ["pharmacien"] },
      {
        t: "Psychologue",
        cles: ["psychologue", "sante mentale", "accompagnement psychologique"],
      },
      {
        t: "Professionnel du psychotraumatisme",
        cles: ["psychotraumatisme", "violences subies"],
      },
      { t: "Gynécologue, sage-femme", cles: ["gynecolog", "sage-femme"] },
      { t: "Dermatologue", cles: ["dermatolog"] },
      { t: "Pédiatre", cles: ["pediatre"] },
      { t: "Cardiologue", cles: ["cardiolog"] },
      {
        t: "Diététicien, nutritionniste",
        cles: ["dietet", "nutritionniste", "professionnel specialise"],
      },
      {
        t: "Kinésithérapeute, ostéopathe",
        cles: ["osteopath", "kinesitherapeute"],
      },
      {
        t: "Urgences et lignes d'écoute",
        cles: ["urgence", "le 15", "112", "3114", "centre antipoison", "sans delai"],
      },
    ],
  },
  {
    g: "Confrères et partenaires",
    items: [
      { t: "Sophrologue", cles: [] },
      { t: "Réflexologue, praticien en massage", cles: [] },
      { t: "Naturopathe", cles: [] },
      { t: "Autre praticien", cles: [] },
      { t: "Lieu (salle, cabinet partagé)", cles: [] },
      { t: "Fournisseur, laboratoire", cles: [] },
    ],
  },
];

export const PROFESSIONS_PLATES: Profession[] = PROFESSIONS.reduce<Profession[]>(
  (a, g) => a.concat(g.items),
  [],
);

export const SENS_RELATION = [
  "Je lui adresse des clients",
  "Il ou elle m'adresse des clients",
  "Nous nous adressons mutuellement des clients",
  "Fournisseur ou partenaire",
];

/* -------------------------------------------------------------------------
   Provenance des clients
   ------------------------------------------------------------------------- */

export const SOURCES = [
  "Bouche-à-oreille — un proche",
  "Orientation d'un professionnel",
  "Atelier ou conférence",
  "Ancien client qui revient",
  "Passage devant le cabinet",
  "Fiche Google",
  "Site internet",
  "Réseaux sociaux",
  "Annuaire de praticiens",
  "Autre",
];

/** Ce qui relève du référencement, par opposition au réseau humain. */
export const NUMERIQUE = [
  "Fiche Google",
  "Site internet",
  "Réseaux sociaux",
  "Annuaire de praticiens",
];

/* -------------------------------------------------------------------------
   Facturation
   ------------------------------------------------------------------------- */

export const PRESTATIONS = [
  "Bilan de vitalité",
  "Rendez-vous de suivi",
  "Point d'étape",
  "Séance de réflexologie",
  "Atelier",
  "Autre",
];

export const CATEGORIES = ["BNC — naturopathie", "BIC — réflexologie"];

export const PAIEMENTS = ["Virement", "Carte bancaire", "Chèque", "Espèces"];

export const TYPES_DEPOT = [
  "Vocal",
  "E-mail",
  "Note écrite",
  "Carnet d'observation",
];

/** Les champs recopiés dans l'historique à la clôture d'un rendez-vous. */
export const CHAMPS_SEANCE = [
  "date",
  "depuis",
  "corpsRessenti",
  "application",
  "depots",
  "motif",
  "verbatim",
  "tempH",
  "tempN",
  "emos",
  "spheres",
  "verifs",
  "pistes",
  "orientation",
  "suite",
] as const;
