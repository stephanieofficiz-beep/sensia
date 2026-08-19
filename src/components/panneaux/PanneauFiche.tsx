"use client";

import {
  BlocAssoc,
  BlocEmotion,
  BlocProduits,
  ContactsPourFiche,
} from "@/components/panneaux/blocs";
import {
  Avis,
  Bloc,
  EnteteFiche,
  Etiquettes,
  Puce,
} from "@/components/ui/primitives";
import { classeFamille, photosensibilisante } from "@/lib/recherche";
import type { Fiche } from "@/lib/types";

/**
 * La fiche complète. L'ordre des blocs n'est pas décoratif : indications,
 * puis contre-indications, puis effets indésirables — ce qui protège vient
 * avant ce qui décrit.
 */
export function PanneauFiche({ fiche }: { fiche: Fiche }) {
  const soleil = photosensibilisante(fiche);

  return (
    <>
      <EnteteFiche
        sur={
          <Etiquettes className="mt-0 mb-2">
            <Puce teinte={classeFamille(fiche)}>{fiche.famille}</Puce>
          </Etiquettes>
        }
        titre={fiche.nom}
        latin={fiche.latin}
      />

      {fiche.photo ? (
        <Bloc
          titre="Photosensibilisation"
          texte={fiche.photo}
          ton={soleil ? "soleil" : "soleil-ok"}
        />
      ) : null}

      <Bloc titre="Indications" texte={fiche.indications} />
      <Bloc
        titre="Contre-indications et précautions"
        texte={fiche.ci}
        ton="danger"
      />
      <Bloc
        titre="Effets indésirables"
        texte={fiche.indesirables}
        ton="danger"
      />
      <Bloc titre="Mode d'emploi" texte={fiche.emploi} />
      <BlocAssoc fiche={fiche} />
      <Bloc titre="Propriétés" texte={fiche.proprietes} />
      <Bloc titre="Identification" texte={fiche.identification} />
      <BlocEmotion />
      <BlocProduits fiche={fiche} />
      <Bloc titre="Limites et orientation" texte={fiche.limites} ton="danger" />
      <ContactsPourFiche fiche={fiche} />

      <Avis>
        Ces contenus n&apos;ont pas valeur d&apos;avis médical. Le praticien ne
        prescrit aucun examen et n&apos;interprète aucun résultat : il invite la
        personne à consulter son médecin traitant.
      </Avis>
    </>
  );
}
