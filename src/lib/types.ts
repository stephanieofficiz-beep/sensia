/** Formes des données de la base de connaissances. */

export type Famille =
  | "Aromathérapie"
  | "Phytothérapie"
  | "Gemmothérapie"
  | "Fleurs de Bach"
  | "Homéopathie"
  | "Micronutrition"
  | "Vitamines"
  | "Compléments nutritionnels"
  | "Huiles végétales & hydrolats";

export type Produit = { labo: string; nom: string };

export type Fiche = {
  famille: string;
  nom: string;
  latin: string;
  photo: string;
  identification: string;
  proprietes: string;
  indications: string;
  ci: string;
  emploi: string;
  limites: string;
  indesirables: string;
  produits?: Produit[];
  assoc: string;
};

export type Motif = {
  motif: string;
  he: string;
  plantes: string;
  orienter: string;
};

export type Sphere = {
  sphere: string;
  motifs: Motif[];
  produits?: Produit[];
};

export type Temperament = {
  famille: string;
  nom: string;
  resume: string;
  morphologie: string;
  fonctionnement: string;
  forces: string;
  vigilance: string;
  besoins: string;
  alimentation: string;
  plantes: string;
  he: string;
  limites: string;
};

export type Emotion = {
  nom: string;
  resume: string;
  mots: string;
  corps: string;
  questions: string[];
  pistes: string;
  plantes: string;
  he: string;
  tradition: string;
  orienter: string;
};

export type ZoneCorps = {
  nom: string;
  resume: string;
  mots: string;
  observe: string;
  questions: string[];
  pistes: string;
  plantes: string;
  he: string;
  emotions: string;
  orienter: string;
};

/* -------------------------------------------------------------------------
   État de travail — jamais persisté : tout disparaît à la fermeture.
   ------------------------------------------------------------------------- */

export type Depot = {
  date: string;
  type: string;
  fichier: string;
  mime: string;
  url: string;
  mots: string;
  retenu: string;
};

/** Les champs d'une séance recopiés à la clôture d'un rendez-vous. */
export type Seance = {
  date: string;
  depuis: string;
  corpsRessenti: string;
  application: string;
  depots: string;
  motif: string;
  verbatim: string;
  tempH: string;
  tempN: string;
  emos: string[];
  spheres: string[];
  verifs: string[];
  pistes: string;
  orientation: string;
  suite: string;
};

export type Bilan = Seance & {
  nom: string;
  telephone: string;
  email: string;
  seances: Seance[];
  depotsListe: Depot[];
  provenance: string;
  provenanceDetail: string;
  age: string;
  rythme: string;
  foyer: string;
  suiviMed: string;
  antecedents: string;
  traitements: string;
  allergies: string;
  sommeil: string;
  alimentation: string;
  hydratation: string;
  transit: string;
  activite: string;
  stimulants: string;
  energie: string;
  douleurs: string;
  evenements: string;
  soutiens: string;
  objectifs: string;
  dejaEssaye: string;
};

/** Clés de `Bilan` portant une valeur texte — celles que `Champ` sait éditer. */
export type CleTexte = {
  [K in keyof Bilan]: Bilan[K] extends string ? K : never;
}[keyof Bilan];

/** Clés de `Bilan` portant une liste de cases cochées. */
export type CleListe = "emos" | "spheres" | "verifs";

export type Contact = {
  nom: string;
  profession: string;
  structure: string;
  tel: string;
  email: string;
  adresse: string;
  motif: string;
  sens: string;
};

export type Provenance = { source: string; detail: string };

export type Cabinet = {
  nom: string;
  adresse: string;
  siret: string;
  activite: string;
  mentionTVA: string;
  plafond: string;
  tauxBIC: string;
  tauxBNC: string;
};

export type Facture = {
  num: string;
  client: string;
  dateP: string;
  prestation: string;
  montant: string;
  categorie: string;
  paiement: string;
  payee: boolean;
};

export type SaisieFacture = Omit<Facture, "num">;

export type Onglet =
  | "bilan"
  | "motifs"
  | "fiches"
  | "terrain"
  | "emotions"
  | "reseau"
  | "compta";

/** Ce qui est ouvert dans le panneau de détail, s'il y a lieu. */
export type Detail =
  | { type: "fiche"; nom: string }
  | { type: "motif"; sphere: string; motif: string }
  | { type: "temperament"; nom: string }
  | { type: "emotion"; nom: string }
  | { type: "corps"; nom: string }
  | { type: "seance"; index: number }
  | { type: "facture"; num: string }
  | null;
