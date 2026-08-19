"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { aujourdhui, numeroFacture } from "@/lib/texte";
import type {
  Bilan,
  Cabinet,
  CleListe,
  CleTexte,
  Contact,
  Depot,
  Detail,
  Facture,
  Produit,
  Provenance,
  SaisieFacture,
  Seance,
} from "@/lib/types";

/* -------------------------------------------------------------------------
   Rien n'est persisté, et c'est délibéré : la page annonce « tout disparaît
   si vous fermez la page », et le dossier d'une personne n'a pas à rester
   dans le navigateur d'un cabinet. Aucun appel réseau non plus.
   ------------------------------------------------------------------------- */

export type Theme = "auto" | "clair" | "sombre";
export type VueBilan = "anamnese" | "seance";

const seanceVide = (): Seance => ({
  date: aujourdhui(),
  depuis: "",
  corpsRessenti: "",
  application: "",
  depots: "",
  motif: "",
  verbatim: "",
  tempH: "",
  tempN: "",
  emos: [],
  spheres: [],
  verifs: [],
  pistes: "",
  orientation: "",
  suite: "",
});

const bilanVide = (): Bilan => ({
  ...seanceVide(),
  nom: "",
  telephone: "",
  email: "",
  seances: [],
  depotsListe: [],
  provenance: "",
  provenanceDetail: "",
  age: "",
  rythme: "",
  foyer: "",
  suiviMed: "",
  antecedents: "",
  traitements: "",
  allergies: "",
  sommeil: "",
  alimentation: "",
  hydratation: "",
  transit: "",
  activite: "",
  stimulants: "",
  energie: "",
  douleurs: "",
  evenements: "",
  soutiens: "",
  objectifs: "",
  dejaEssaye: "",
});

const contactVide = (): Contact => ({
  nom: "",
  profession: "Médecin traitant",
  structure: "",
  tel: "",
  email: "",
  adresse: "",
  motif: "",
  sens: "Je lui adresse des clients",
});

const cabinetInitial = (): Cabinet => ({
  nom: "",
  adresse: "",
  siret: "",
  activite: "Naturopathie · Réflexologie",
  mentionTVA: "TVA non applicable, article 293 B du code général des impôts",
  plafond: "",
  tauxBIC: "21,2",
  tauxBNC: "26,1",
});

const saisieFactureVide = (): SaisieFacture => ({
  client: "",
  dateP: "",
  prestation: "Bilan de vitalité",
  montant: "",
  categorie: "BNC — naturopathie",
  paiement: "Virement",
  payee: true,
});

/** Extrait d'un bilan les seuls champs qui appartiennent au rendez-vous. */
function extraitSeance(b: Bilan): Seance {
  return {
    date: b.date,
    depuis: b.depuis,
    corpsRessenti: b.corpsRessenti,
    application: b.application,
    depots: b.depots,
    motif: b.motif,
    verbatim: b.verbatim,
    tempH: b.tempH,
    tempN: b.tempN,
    emos: [...b.emos],
    spheres: [...b.spheres],
    verifs: [...b.verifs],
    pistes: b.pistes,
    orientation: b.orientation,
    suite: b.suite,
  };
}

type Store = {
  /* --- interface --- */
  q: string;
  setQ: (v: string) => void;
  theme: Theme;
  cycleTheme: () => void;
  /** Mode découverte : la lecture émotionnelle reste floutée. */
  decouverte: boolean;
  basculeDecouverte: () => void;
  detail: Detail;
  ouvre: (d: Detail) => void;
  ferme: () => void;

  /* --- bilan --- */
  bilan: Bilan;
  bilanVue: VueBilan;
  setBilanVue: (v: VueBilan) => void;
  setChamp: (cle: CleTexte, v: string) => void;
  basculeListe: (cle: CleListe, v: string) => void;
  ajouteDepot: (d: Depot) => void;
  majDepot: (i: number, cle: "mots" | "retenu", v: string) => void;
  retireDepot: (i: number) => void;
  /** Range le rendez-vous dans l'historique. Faux si rien n'a été noté. */
  cloreSeance: () => boolean;

  /* --- réseau --- */
  contacts: Contact[];
  saisieContact: Contact;
  setSaisieContact: (cle: keyof Contact, v: string) => void;
  /** Faux si le nom manque. */
  ajouteContact: () => boolean;
  retireContact: (i: number) => void;
  provenances: Provenance[];
  saisieProvenance: Provenance;
  setSaisieProvenance: (cle: keyof Provenance, v: string) => void;
  ajouteProvenance: () => void;

  /* --- facturation --- */
  cabinet: Cabinet;
  setCabinet: (cle: keyof Cabinet, v: string) => void;
  factures: Facture[];
  saisieFacture: SaisieFacture;
  setSaisieFacture: <K extends keyof SaisieFacture>(
    cle: K,
    v: SaisieFacture[K],
  ) => void;
  /** Faux si le montant manque. */
  ajouteFacture: () => boolean;
  basculePayee: (num: string) => void;
  retireFacture: (num: string) => void;

  /* --- références produits de la praticienne --- */
  produitsPerso: Record<string, Produit[]>;
  ajouteProduit: (fiche: string, p: Produit) => void;
  retireProduit: (fiche: string, nom: string) => void;

  /* --- décor --- */
  decorG: string;
  decorD: string;
  setDecor: (cote: "g" | "d", url: string) => void;
};

const Contexte = createContext<Store | null>(null);

export function FournisseurEtat({ children }: { children: ReactNode }) {
  const [q, setQ] = useState("");
  const [theme, setTheme] = useState<Theme>("auto");
  const [decouverte, setDecouverte] = useState(true);
  const [detail, setDetail] = useState<Detail>(null);

  const [bilan, setBilan] = useState<Bilan>(bilanVide);
  const [bilanVue, setBilanVue] = useState<VueBilan>("anamnese");

  const [contacts, setContacts] = useState<Contact[]>([]);
  const [saisieContact, setSaisieContactState] = useState<Contact>(contactVide);
  const [provenances, setProvenances] = useState<Provenance[]>([]);
  const [saisieProvenance, setSaisieProvenanceState] = useState<Provenance>({
    source: "Bouche-à-oreille — un proche",
    detail: "",
  });

  const [cabinet, setCabinetState] = useState<Cabinet>(cabinetInitial);
  const [factures, setFactures] = useState<Facture[]>([]);
  const [suivant, setSuivant] = useState(1);
  const [saisieFacture, setSaisieFactureState] =
    useState<SaisieFacture>(saisieFactureVide);

  const [produitsPerso, setProduitsPerso] = useState<Record<string, Produit[]>>(
    {},
  );

  const [decorG, setDecorG] = useState("");
  const [decorD, setDecorD] = useState("");

  /* --- interface --- */

  const cycleTheme = useCallback(() => {
    const suite: Record<Theme, Theme> = {
      auto: "clair",
      clair: "sombre",
      sombre: "auto",
    };
    const prochain = suite[theme];
    // Le thème vit sur <html> : les variables du système de design y sont
    // redéfinies, et la bascule reste ainsi purement CSS.
    document.documentElement.dataset.theme = prochain;
    setTheme(prochain);
  }, [theme]);

  const basculeDecouverte = useCallback(() => {
    setDecouverte((d) => !d);
    setDetail(null);
  }, []);

  const ouvre = useCallback((d: Detail) => setDetail(d), []);
  const ferme = useCallback(() => setDetail(null), []);

  /* --- bilan --- */

  const setChamp = useCallback((cle: CleTexte, v: string) => {
    setBilan((b) => ({ ...b, [cle]: v }));
  }, []);

  const basculeListe = useCallback((cle: CleListe, v: string) => {
    setBilan((b) => {
      const arr = b[cle];
      return {
        ...b,
        [cle]: arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v],
      };
    });
  }, []);

  const ajouteDepot = useCallback((d: Depot) => {
    setBilan((b) => ({ ...b, depotsListe: [...b.depotsListe, d] }));
  }, []);

  const majDepot = useCallback(
    (i: number, cle: "mots" | "retenu", v: string) => {
      setBilan((b) => ({
        ...b,
        depotsListe: b.depotsListe.map((d, j) =>
          j === i ? { ...d, [cle]: v } : d,
        ),
      }));
    },
    [],
  );

  const retireDepot = useCallback(
    (i: number) => {
      // Le fichier n'a jamais quitté l'appareil : on libère l'URL locale.
      const d = bilan.depotsListe[i];
      if (d && d.url) URL.revokeObjectURL(d.url);
      setBilan((b) => ({
        ...b,
        depotsListe: b.depotsListe.filter((_, j) => j !== i),
      }));
    },
    [bilan.depotsListe],
  );

  const cloreSeance = useCallback((): boolean => {
    if (!bilan.motif && !bilan.verbatim) return false;
    // L'anamnèse appartient à la personne et ne bouge pas ; seuls les
    // champs du rendez-vous sont archivés puis remis à zéro.
    const archive = extraitSeance(bilan);
    setBilan((b) => ({
      ...b,
      ...seanceVide(),
      date: b.date,
      seances: [...b.seances, archive],
    }));
    return true;
  }, [bilan]);

  /* --- réseau --- */

  const setSaisieContact = useCallback((cle: keyof Contact, v: string) => {
    setSaisieContactState((s) => ({ ...s, [cle]: v }));
  }, []);

  const ajouteContact = useCallback((): boolean => {
    if (!saisieContact.nom) return false;
    setContacts((l) => [...l, { ...saisieContact }]);
    // La profession et le sens de la relation restent : on saisit souvent
    // plusieurs contacts de même nature à la suite.
    setSaisieContactState((s) => ({
      ...s,
      nom: "",
      structure: "",
      tel: "",
      email: "",
      adresse: "",
      motif: "",
    }));
    return true;
  }, [saisieContact]);

  const retireContact = useCallback((i: number) => {
    setContacts((l) => l.filter((_, j) => j !== i));
  }, []);

  const setSaisieProvenance = useCallback(
    (cle: keyof Provenance, v: string) => {
      setSaisieProvenanceState((s) => ({ ...s, [cle]: v }));
    },
    [],
  );

  const ajouteProvenance = useCallback(() => {
    setProvenances((l) => [...l, { ...saisieProvenance }]);
    setSaisieProvenanceState((s) => ({ ...s, detail: "" }));
  }, [saisieProvenance]);

  /* --- facturation --- */

  const setCabinet = useCallback((cle: keyof Cabinet, v: string) => {
    setCabinetState((c) => ({ ...c, [cle]: v }));
  }, []);

  const setSaisieFacture = useCallback(
    <K extends keyof SaisieFacture>(cle: K, v: SaisieFacture[K]) => {
      setSaisieFactureState((s) => ({ ...s, [cle]: v }));
    },
    [],
  );

  const ajouteFacture = useCallback((): boolean => {
    if (!saisieFacture.montant) return false;
    setFactures((l) => [
      ...l,
      { num: numeroFacture(suivant), ...saisieFacture },
    ]);
    setSuivant((n) => n + 1);
    setSaisieFactureState((s) => ({ ...s, client: "", montant: "" }));
    return true;
  }, [saisieFacture, suivant]);

  const basculePayee = useCallback((num: string) => {
    setFactures((l) =>
      l.map((x) => (x.num === num ? { ...x, payee: !x.payee } : x)),
    );
  }, []);

  const retireFacture = useCallback((num: string) => {
    setFactures((l) => l.filter((x) => x.num !== num));
    setDetail(null);
  }, []);

  /* --- références produits --- */

  const ajouteProduit = useCallback((fiche: string, p: Produit) => {
    setProduitsPerso((m) => ({ ...m, [fiche]: [...(m[fiche] || []), p] }));
  }, []);

  const retireProduit = useCallback((fiche: string, nom: string) => {
    setProduitsPerso((m) => ({
      ...m,
      [fiche]: (m[fiche] || []).filter((p) => p.nom !== nom),
    }));
  }, []);

  /* --- décor --- */

  const setDecor = useCallback(
    (cote: "g" | "d", url: string) => {
      const ancien = cote === "g" ? decorG : decorD;
      // Les deux côtés peuvent partager la même image : on ne libère que
      // ce qui n'est plus affiché nulle part.
      if (ancien && ancien !== url && ancien !== (cote === "g" ? decorD : decorG))
        URL.revokeObjectURL(ancien);
      (cote === "g" ? setDecorG : setDecorD)(url);
    },
    [decorG, decorD],
  );

  const valeur = useMemo<Store>(
    () => ({
      q,
      setQ,
      theme,
      cycleTheme,
      decouverte,
      basculeDecouverte,
      detail,
      ouvre,
      ferme,
      bilan,
      bilanVue,
      setBilanVue,
      setChamp,
      basculeListe,
      ajouteDepot,
      majDepot,
      retireDepot,
      cloreSeance,
      contacts,
      saisieContact,
      setSaisieContact,
      ajouteContact,
      retireContact,
      provenances,
      saisieProvenance,
      setSaisieProvenance,
      ajouteProvenance,
      cabinet,
      setCabinet,
      factures,
      saisieFacture,
      setSaisieFacture,
      ajouteFacture,
      basculePayee,
      retireFacture,
      produitsPerso,
      ajouteProduit,
      retireProduit,
      decorG,
      decorD,
      setDecor,
    }),
    [
      q,
      theme,
      cycleTheme,
      decouverte,
      basculeDecouverte,
      detail,
      ouvre,
      ferme,
      bilan,
      bilanVue,
      setChamp,
      basculeListe,
      ajouteDepot,
      majDepot,
      retireDepot,
      cloreSeance,
      contacts,
      saisieContact,
      setSaisieContact,
      ajouteContact,
      retireContact,
      provenances,
      saisieProvenance,
      setSaisieProvenance,
      ajouteProvenance,
      cabinet,
      setCabinet,
      factures,
      saisieFacture,
      setSaisieFacture,
      ajouteFacture,
      basculePayee,
      retireFacture,
      produitsPerso,
      ajouteProduit,
      retireProduit,
      decorG,
      decorD,
      setDecor,
    ],
  );

  return <Contexte.Provider value={valeur}>{children}</Contexte.Provider>;
}

export function useEtat(): Store {
  const c = useContext(Contexte);
  if (!c) throw new Error("useEtat doit être appelé sous FournisseurEtat.");
  return c;
}
