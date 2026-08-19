"use client";

import { Champ, Choix, Zone } from "@/components/ui/champs";
import { Groupe } from "@/components/ui/primitives";
import { useEtat } from "@/etat/store";
import { SOURCES } from "@/lib/constantes";

/**
 * Le premier rendez-vous. L'ordre des sections est celui de l'entretien :
 * on situe la personne, on sécurise (traitements, antécédents, allergies),
 * puis seulement on descend vers ce qu'elle ressent et ce qu'elle cherche.
 */
export function Anamnese() {
  const { bilan: b, setChamp } = useEtat();

  return (
    <>
      <Groupe>Contexte</Groupe>
      <Champ titre="Âge" valeur={b.age} onChange={(v) => setChamp("age", v)} />
      <Zone
        titre="Rythme de vie et de travail"
        aide="Horaires, trajets, charge, ce qui structure ses journées"
        valeur={b.rythme}
        onChange={(v) => setChamp("rythme", v)}
      />
      <Champ
        titre="Situation de vie"
        aide="Avec qui elle vit, enfants, aidance éventuelle"
        valeur={b.foyer}
        onChange={(v) => setChamp("foyer", v)}
      />

      <Groupe>Suivi médical — à remplir avant tout conseil</Groupe>
      <Champ
        titre="Suivi en cours"
        aide="Médecin traitant, spécialistes, examens récents"
        valeur={b.suiviMed}
        onChange={(v) => setChamp("suiviMed", v)}
      />
      <Zone
        titre="Antécédents notables"
        aide="Ce qu'elle souhaite partager, sans insister"
        valeur={b.antecedents}
        onChange={(v) => setChamp("antecedents", v)}
      />
      <Zone
        titre="Traitements en cours"
        aide="Médicaments, compléments, contraception — le champ le plus important de la page"
        valeur={b.traitements}
        onChange={(v) => setChamp("traitements", v)}
      />
      <Champ
        titre="Allergies et intolérances"
        aide="Médicaments, plantes, aliments"
        valeur={b.allergies}
        onChange={(v) => setChamp("allergies", v)}
      />

      <Groupe>Hygiène de vie</Groupe>
      <Zone
        titre="Sommeil"
        aide="Heures de coucher et de lever, endormissement, réveils, état au réveil"
        valeur={b.sommeil}
        onChange={(v) => setChamp("sommeil", v)}
      />
      <Zone
        titre="Alimentation"
        aide="Une journée type, rythme des repas, grignotages, ce qu'elle aime"
        valeur={b.alimentation}
        onChange={(v) => setChamp("alimentation", v)}
      />
      <Champ
        titre="Hydratation et boissons"
        aide="Eau, café, thé, alcool — quantités et moments"
        valeur={b.hydratation}
        onChange={(v) => setChamp("hydratation", v)}
      />
      <Champ
        titre="Digestion et transit"
        aide="Fréquence, confort, ballonnements, lourdeurs"
        valeur={b.transit}
        onChange={(v) => setChamp("transit", v)}
      />
      <Champ
        titre="Activité physique et temps dehors"
        aide="Ce qu'elle fait réellement, pas ce qu'elle voudrait faire"
        valeur={b.activite}
        onChange={(v) => setChamp("activite", v)}
      />
      <Champ
        titre="Tabac, écrans, autres"
        valeur={b.stimulants}
        onChange={(v) => setChamp("stimulants", v)}
      />

      <Groupe>Ce qu&apos;elle ressent</Groupe>
      <Champ
        titre="Énergie sur la journée"
        aide="À quels moments elle monte, à quels moments elle tombe"
        valeur={b.energie}
        onChange={(v) => setChamp("energie", v)}
      />
      <Zone
        titre="Douleurs ou gênes"
        aide="Où, depuis quand, dans quelles circonstances"
        valeur={b.douleurs}
        onChange={(v) => setChamp("douleurs", v)}
      />

      <Groupe>Contexte de vie</Groupe>
      <Zone
        titre="Événements marquants"
        aide="Ce qu'elle choisit d'en dire — on n'insiste jamais"
        valeur={b.evenements}
        onChange={(v) => setChamp("evenements", v)}
      />
      <Champ
        titre="Ses appuis"
        aide="À qui elle peut parler, ce qui lui fait du bien"
        valeur={b.soutiens}
        onChange={(v) => setChamp("soutiens", v)}
      />

      <Groupe>Comment elle est arrivée jusqu&apos;à vous</Groupe>
      <Choix
        titre="Vous venez de la part de qui"
        aide="La question à poser au premier rendez-vous : c'est elle qui vous dira où entretenir vos efforts"
        valeur={b.provenance}
        options={SOURCES}
        onChange={(v) => setChamp("provenance", v)}
      />
      <Champ
        titre="Précisez"
        aide="Le nom de la personne, du professionnel, ou le réseau exact"
        valeur={b.provenanceDetail}
        onChange={(v) => setChamp("provenanceDetail", v)}
      />

      <Groupe>Ce qu&apos;elle vient chercher</Groupe>
      <Zone
        titre="Ses attentes, dans ses mots"
        valeur={b.objectifs}
        onChange={(v) => setChamp("objectifs", v)}
      />
      <Zone
        titre="Ce qu'elle a déjà essayé"
        aide="Et ce qui a marché ou non"
        valeur={b.dejaEssaye}
        onChange={(v) => setChamp("dejaEssaye", v)}
      />
    </>
  );
}
