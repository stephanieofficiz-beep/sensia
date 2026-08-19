/* Vérification du portage : on rejoue la logique métier sur des cas réels. */
import { calculePistes } from "@/lib/pistes";
import { requete, trouve, colle, classeFamille } from "@/lib/recherche";
import { synthese } from "@/lib/synthese";
import { decoupe, eur, nombre, formateDate, plat } from "@/lib/texte";
import { FICHES, MOTIFS, EMOS, TEMPS, CORPS, SYN } from "@/lib/donnees";
import type { Bilan } from "@/lib/types";

let ko = 0;
const ok = (nom: string, cond: boolean, detail?: unknown) => {
  console.log(`${cond ? "  ok  " : "  KO  "} ${nom}`, cond ? "" : detail ?? "");
  if (!cond) ko++;
};

console.log("\n== données ==");
ok("210 fiches", FICHES.length === 210, FICHES.length);
ok("10 sphères", MOTIFS.length === 10, MOTIFS.length);
ok("8 tempéraments", TEMPS.length === 8, TEMPS.length);
ok("10 émotions", EMOS.length === 10, EMOS.length);
ok("15 zones du corps", CORPS.length === 15, CORPS.length);
ok("51 synonymes", Object.keys(SYN).length === 51);
ok("accents intacts", FICHES.some((f) => f.famille === "Aromathérapie"));

console.log("\n== texte ==");
ok("plat", plat("Aromathérapie") === "aromatherapie", plat("Aromathérapie"));
ok(
  "decoupe garde les parenthèses",
  JSON.stringify(decoupe("Lavande, Menthe poivrée (pas avant 6 ans), Basilic")) ===
    JSON.stringify(["Lavande", "Menthe poivrée (pas avant 6 ans)", "Basilic"]),
  decoupe("Lavande, Menthe poivrée (pas avant 6 ans), Basilic"),
);
ok("eur", eur(56.5) === "56,50 €", eur(56.5));
ok("nombre virgule", nombre("56,5") === 56.5);
ok("date longue", formateDate("01012026", true) === "01/01/2026", formateDate("01012026", true));
ok("date courte", formateDate("0110", false) === "01/10", formateDate("0110", false));

console.log("\n== recherche ==");
ok("synonyme insomnie", requete("insomnie").includes("sommeil"), requete("insomnie"));
ok("trouve exact", trouve("Lavande vraie")?.nom === "Lavande vraie");
ok(
  "trouve avec garde",
  trouve("Menthe poivrée (pas avant 6 ans)")?.nom?.startsWith("Menthe poivrée") === true,
  trouve("Menthe poivrée (pas avant 6 ans)")?.nom,
);
ok("trouve tiret", trouve("—") === null);
ok("classeFamille", classeFamille(FICHES.find((f) => f.famille === "Fleurs de Bach")!) === "bach");
ok("colle indexe le latin", colle(FICHES[0]).includes("lavandula"));

console.log("\n== pistes : filtre de sécurité ==");
const base = (p: Partial<Bilan>): Bilan =>
  ({
    nom: "", telephone: "", email: "", date: "", seances: [], depotsListe: [],
    motif: "", verbatim: "", tempH: "", tempN: "", emos: [], spheres: [],
    verifs: [], pistes: "", orientation: "", suite: "", depuis: "",
    corpsRessenti: "", application: "", depots: "", provenance: "",
    provenanceDetail: "", age: "", rythme: "", foyer: "", suiviMed: "",
    antecedents: "", traitements: "", allergies: "", sommeil: "",
    alimentation: "", hydratation: "", transit: "", activite: "",
    stimulants: "", energie: "", douleurs: "", evenements: "", soutiens: "",
    objectifs: "", dejaEssaye: "", ...p,
  }) as Bilan;

const vide = calculePistes(base({}));
ok("filtre inactif quand rien n'est rempli", vide.renseigne === false);
ok("aucune piste sans rien de coché", vide.pistes.length === 0);

const sommeil = MOTIFS[0].sphere;
const r1 = calculePistes(base({ spheres: [sommeil] }));
ok(`pistes depuis la sphère « ${sommeil} »`, r1.pistes.length > 0, r1.pistes.length);
ok("au plus 16 pistes", r1.pistes.length <= 16, r1.pistes.length);
ok(
  "classées par convergence décroissante",
  r1.pistes.every((p, i) => i === 0 || r1.pistes[i - 1].occurrences >= p.occurrences),
);
ok("chaque piste a une fiche", r1.pistes.every((p) => !!p.fiche));
ok("répartition non vide", r1.repartition.length > 0, r1.repartition);

// Grossesse écrite en toutes lettres dans les traitements : le filtre doit mordre.
const r2 = calculePistes(
  base({ spheres: [sommeil], traitements: "Enceinte de 4 mois, aucun traitement." }),
);
ok("filtre actif", r2.renseigne === true);
ok("signal grossesse repéré", r2.signaux.some((s) => s.nom === "grossesse"), r2.signaux);
ok(
  "au moins une piste heurte la grossesse",
  r2.pistes.some((p) => p.heurts.length > 0),
  r2.pistes.filter((p) => p.heurts.length).map((p) => p.nom),
);

// Point de vigilance coché plutôt qu'écrit.
const r3 = calculePistes(base({ spheres: [sommeil], verifs: ["Grossesse en cours"] }));
ok("case cochée active le filtre", r3.renseigne === true);
ok("signal issu de la case", r3.signaux.some((s) => s.nom === "Grossesse en cours"));
ok("heurts détectés via la case", r3.pistes.some((p) => p.heurts.length > 0));

const r4 = calculePistes(base({ emos: [EMOS[0].nom], tempH: TEMPS[0].nom }));
ok("pistes depuis émotion + tempérament", r4.pistes.length > 0, r4.pistes.length);
ok(
  "origines nommées",
  r4.pistes.every((p) => p.origines.length > 0),
);

console.log("\n== synthèse ==");
const s = synthese(
  base({
    nom: "A. B.", date: "19/08/2026", telephone: "06 00 00 00 00",
    traitements: "Levothyrox", motif: "fatigue le matin",
    emos: [EMOS[0].nom], spheres: [sommeil], verifs: ["Grossesse en cours"],
  }),
);
ok("titre", s.startsWith("BILAN DE VITALITÉ — A. B. — 19/08/2026"), s.slice(0, 60));
ok("coordonnées", s.includes("Téléphone : 06 00 00 00 00"));
ok("suivi médical", s.includes("Traitements en cours : Levothyrox"));
ok("vigilance groupée", s.includes("Grossesse et allaitement : Grossesse en cours"));
ok("mention finale", s.includes("ni un diagnostic, ni un avis médical"));
const sVide = synthese(base({}));
ok("aucun point relevé quand rien n'est coché", sVide.includes("Aucun point relevé."));

console.log(ko ? `\n${ko} vérification(s) en échec\n` : "\nToutes les vérifications passent\n");
process.exit(ko ? 1 : 0);
