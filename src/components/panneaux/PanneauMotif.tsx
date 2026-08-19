"use client";

import { BlocJetons } from "@/components/panneaux/Jetons";
import { BlocProduitsSphere } from "@/components/panneaux/blocs";
import { Avis, Bloc, Compte, EnteteFiche } from "@/components/ui/primitives";
import type { Motif } from "@/lib/types";

export function PanneauMotif({
  sphere,
  motif,
}: {
  sphere: string;
  motif: Motif;
}) {
  return (
    <>
      <EnteteFiche
        sur={<Compte className="mb-1.5">{sphere}</Compte>}
        titre={motif.motif}
      />
      <BlocJetons titre="Huiles essentielles" cellule={motif.he} />
      <BlocJetons titre="Plantes" cellule={motif.plantes} />
      <Bloc titre="Quand orienter" texte={motif.orienter} ton="danger" />
      <BlocProduitsSphere sphere={sphere} />
      <Avis>
        Une piste n&apos;est jamais un protocole : le choix se fait selon le
        terrain, le tempérament et la situation de la personne. Vérifiez toujours
        grossesse, traitements en cours, antécédent hormonodépendant, terrain et
        allergies.
      </Avis>
    </>
  );
}
