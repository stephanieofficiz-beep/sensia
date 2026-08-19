"use client";

import {
  Avis,
  CadreBloc,
  Etiquettes,
  Puce,
  TitreBloc,
} from "@/components/ui/primitives";
import { useEtat } from "@/etat/store";
import { calculePistes } from "@/lib/pistes";
import type { Bilan } from "@/lib/types";

/**
 * Les pistes calculées à partir de ce qui a été coché en séance, confrontées
 * aux points de vigilance. Un décompte de convergence, pas un protocole.
 */
export function Pistes({ bilan }: { bilan: Bilan }) {
  const { ouvre } = useEtat();
  const { renseigne, signaux, pistes, repartition } = calculePistes(bilan);

  return (
    <>
      {renseigne ? (
        <CadreBloc>
          <TitreBloc>Ce qui a été relevé</TitreBloc>
          <p className="text-[15px]">
            {signaux.length
              ? signaux.map((a) => a.nom).join(" · ")
              : "Rien de particulier repéré dans les champs remplis."}
          </p>
        </CadreBloc>
      ) : (
        <CadreBloc ton="danger">
          <TitreBloc ton="danger">Filtre de sécurité inactif</TitreBloc>
          <p className="text-[15px] text-alerte">
            Aucun point de vigilance coché, et les champs traitements,
            antécédents et allergies de l&apos;anamnèse sont vides. Sans eux,
            aucune contre-indication ne peut être repérée : renseignez-les avant
            de tenir compte de ces pistes.
          </p>
        </CadreBloc>
      )}

      {!pistes.length ? (
        <CadreBloc>
          <TitreBloc>Rien à proposer pour le moment</TitreBloc>
          <p className="text-[15px]">
            Cochez au moins une sphère, un état émotionnel ou un tempérament dans
            les notes de séance : les pistes se construisent à partir de ce que
            vous avez repéré.
          </p>
        </CadreBloc>
      ) : (
        <>
          <CadreBloc>
            <TitreBloc>Pistes à examiner — {pistes.length}</TitreBloc>
            <p className="text-[13.5px] text-texte-2 mb-1">{repartition}.</p>
            <p className="text-[13.5px] text-texte-2 mb-2.5">
              Classées par convergence : plus une plante revient dans ce que vous
              avez coché, plus elle mérite d&apos;être regardée. Ce n&apos;est
              pas un protocole.
            </p>

            {pistes.map((p) => (
              <div key={p.nom} className="py-[11px] border-t border-bord">
                <button
                  type="button"
                  onClick={() => ouvre({ type: "fiche", nom: p.nom })}
                  className="text-[15.5px] font-[560] text-left hover:text-accent"
                >
                  {p.nom}
                </button>

                <Etiquettes className="mt-[7px]">
                  <Puce teinte={p.classe}>{p.famille}</Puce>
                  {p.soleil ? (
                    <Puce teinte="soleil">Photosensibilisante</Puce>
                  ) : null}
                </Etiquettes>

                <div className="text-[12.5px] text-texte-3 mt-[7px]">
                  cité dans {p.occurrences} entrée
                  {p.occurrences > 1 ? "s" : ""} —{" "}
                  {p.origines.slice(0, 3).join(", ")}
                </div>

                {p.heurts.length ? (
                  <div className="text-[13px] text-alerte font-[560] mt-[5px]">
                    À vérifier avant tout conseil :{" "}
                    {p.heurts.map((a) => a.nom).join(", ")}
                  </div>
                ) : null}
              </div>
            ))}
          </CadreBloc>

          <Avis>
            Ces pistes sont calculées à partir de ce que vous avez coché : elles
            ne remplacent ni votre lecture, ni la fiche complète de chaque
            plante. Le filtre de sécurité repose sur les mots que vous avez
            saisis dans l&apos;anamnèse — il ne voit que ce qui est écrit.
          </Avis>
        </>
      )}
    </>
  );
}
