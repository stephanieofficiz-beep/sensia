"use client";

import {
  Carte,
  Compte,
  NomCarte,
  TitreSphere,
  Vide,
} from "@/components/ui/primitives";
import { useEtat } from "@/etat/store";
import { MOTIFS } from "@/lib/donnees";
import { motsDe, requete } from "@/lib/recherche";
import { plat } from "@/lib/texte";

/** Les motifs de consultation, rangés par sphère. */
export function VueMotifs() {
  const { q, ouvre } = useEtat();
  const mots = motsDe(requete(q));

  const spheres = MOTIFS.map((s) => ({
    sphere: s.sphere,
    motifs: s.motifs.filter(
      (m) =>
        !mots.length ||
        mots.some((w) =>
          plat(`${m.motif} ${m.he} ${m.plantes} ${s.sphere}`).includes(w),
        ),
    ),
  })).filter((s) => s.motifs.length);

  const total = spheres.reduce((a, s) => a + s.motifs.length, 0);

  if (!total)
    return (
      <Vide
        titre="Aucun motif ne correspond"
        texte="Essayez un autre mot — la recherche accepte aussi les termes médicaux."
      />
    );

  return (
    <>
      <Compte>
        {total} motif{total > 1 ? "s" : ""}
      </Compte>
      {spheres.map((s) => (
        <section key={s.sphere}>
          <TitreSphere>{s.sphere}</TitreSphere>
          {s.motifs.map((m) => (
            <Carte
              key={m.motif}
              onClick={() =>
                ouvre({ type: "motif", sphere: s.sphere, motif: m.motif })
              }
            >
              <NomCarte>{m.motif}</NomCarte>
            </Carte>
          ))}
        </section>
      ))}
    </>
  );
}
