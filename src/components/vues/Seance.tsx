"use client";

import { Depots } from "@/components/vues/Depots";
import { Champ, Choix, Liste, ListeGroupes, Zone } from "@/components/ui/champs";
import { CadreBloc, Groupe, TitreBloc } from "@/components/ui/primitives";
import { useEtat } from "@/etat/store";
import { VERIFS } from "@/lib/constantes";
import { EMOS, MOTIFS, TEMPS } from "@/lib/donnees";

/** Ce qui avait été retenu au rendez-vous précédent, rappelé en tête. */
function RappelDernier() {
  const { bilan } = useEtat();
  const d = bilan.seances[bilan.seances.length - 1];
  if (!d || (!d.pistes && !d.suite)) return null;

  return (
    <CadreBloc ton="emotion">
      <TitreBloc ton="emotion">
        Au rendez-vous précédent{d.date ? ` — ${d.date}` : ""}
      </TitreBloc>
      {d.pistes ? (
        <p className="text-[15px] text-indigo-texte">
          <strong>Pistes retenues :</strong> {d.pistes}
        </p>
      ) : null}
      {d.suite ? (
        <p className="text-[15px] text-indigo-texte mt-1.5">
          <strong>À revoir :</strong> {d.suite}
        </p>
      ) : null}
    </CadreBloc>
  );
}

/** Le rendez-vous de suivi : ce qui s'est passé depuis. */
function EntreDeux() {
  const { bilan: b, setChamp } = useEtat();
  if (!b.seances.length) return null;

  return (
    <>
      <Groupe>Depuis le dernier rendez-vous</Groupe>
      <RappelDernier />
      <Zone
        titre="Ce qui s'est passé depuis"
        aide="Les événements, les changements, ce qui a occupé la période"
        valeur={b.depuis}
        onChange={(v) => setChamp("depuis", v)}
      />
      <Zone
        titre="L'état du corps — ce qu'elle a ressenti"
        aide="Ses mots. L'énergie, le sommeil, la digestion, les douleurs : ce qui a bougé, dans un sens comme dans l'autre"
        valeur={b.corpsRessenti}
        onChange={(v) => setChamp("corpsRessenti", v)}
      />
      <Zone
        titre="Ce qui avait été retenu"
        aide="Appliqué ou non, et pourquoi. Un conseil non suivi est une information, pas un échec"
        valeur={b.application}
        onChange={(v) => setChamp("application", v)}
      />
      <Depots />
    </>
  );
}

export function Seance() {
  const { bilan: b, setChamp, basculeListe } = useEtat();

  const hippo = TEMPS.filter((t) => t.famille.includes("hippocratique")).map(
    (t) => t.nom,
  );
  const neuro = TEMPS.filter((t) => t.famille.includes("neurologique")).map(
    (t) => t.nom,
  );

  return (
    <>
      <EntreDeux />

      {b.seances.length ? <Groupe>Le rendez-vous d&apos;aujourd&apos;hui</Groupe> : null}

      <Champ
        titre="Ce qui l'amène aujourd'hui, dans ses mots"
        aide="La phrase qu'elle emploie, pas votre traduction"
        valeur={b.motif}
        onChange={(v) => setChamp("motif", v)}
      />
      <Zone
        titre="Ce que la personne dit"
        aide="Notez ses phrases telles quelles. Les mots exacts servent plus tard : on les lui reprend en séance."
        valeur={b.verbatim}
        onChange={(v) => setChamp("verbatim", v)}
      />
      <Choix
        titre="Constitution observée"
        aide="Dominante — les types purs n'existent pas"
        valeur={b.tempH}
        options={hippo}
        onChange={(v) => setChamp("tempH", v)}
      />
      <Choix
        titre="Système nerveux autonome"
        valeur={b.tempN}
        options={neuro}
        onChange={(v) => setChamp("tempN", v)}
      />
      <Liste
        titre="États émotionnels repérés"
        aide="Ce que vous avez entendu, pas ce que vous concluez"
        options={EMOS.map((e) => e.nom)}
        choisies={b.emos}
        onToggle={(v) => basculeListe("emos", v)}
      />
      <Liste
        titre="Sphères concernées"
        options={MOTIFS.map((s) => s.sphere)}
        choisies={b.spheres}
        onToggle={(v) => basculeListe("spheres", v)}
      />
      <ListeGroupes
        titre="Points de vigilance relevés"
        aide="Cochez ce qui concerne cette personne. C'est ce qui alimente le filtre de sécurité des pistes."
        groupes={VERIFS}
        choisies={b.verifs}
        onToggle={(v) => basculeListe("verifs", v)}
      />
      <Zone
        titre="Pistes retenues avec la personne"
        aide="Ce qu'elle a choisi, pas ce que vous avez proposé"
        valeur={b.pistes}
        onChange={(v) => setChamp("pistes", v)}
      />
      <Champ
        titre="Orientation conseillée"
        aide="Vers qui, et pourquoi"
        valeur={b.orientation}
        onChange={(v) => setChamp("orientation", v)}
      />
      <Zone
        titre="À revoir au prochain rendez-vous"
        valeur={b.suite}
        onChange={(v) => setChamp("suite", v)}
      />
    </>
  );
}
