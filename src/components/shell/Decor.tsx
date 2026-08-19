"use client";

import { useEtat } from "@/etat/store";

/**
 * Les deux bandeaux photographiques qui bordent la colonne de lecture.
 * Purement décoratifs, et seulement au-delà de 980 px : en dessous, la
 * colonne occupe toute la largeur et il n'y a plus de marge à habiller.
 *
 * Les images restent locales — un objet URL, jamais un téléversement.
 */
export function Decor() {
  const { decorG, decorD } = useEtat();
  if (!decorG && !decorD) return null;

  // `photo-decor` porte l'assombrissement nocturne : il dépend du thème,
  // pas d'un état React, et reste donc en CSS.
  const commun =
    "photo-decor absolute top-0 h-screen object-cover " +
    "w-[max(170px,calc((100vw-800px)/2))]";

  return (
    <div
      className="decor fixed inset-0 pointer-events-none z-0 overflow-hidden max-[980px]:hidden"
      aria-hidden="true"
    >
      {decorG ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={decorG} alt="" className={`${commun} left-0`} />
      ) : null}
      {decorD ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={decorD}
          alt=""
          // Une même photo des deux côtés se reflète plutôt que de se répéter.
          className={`${commun} right-0 ${decorD === decorG ? "-scale-x-100" : ""}`}
        />
      ) : null}
    </div>
  );
}
