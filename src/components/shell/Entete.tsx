"use client";

import Link from "next/link";
import { useRef } from "react";

import { cx } from "@/components/ui/primitives";
import { useEtat } from "@/etat/store";
import { ROUTES, SANS_RECHERCHE } from "@/lib/constantes";
import type { Onglet } from "@/lib/types";

const REGLAGE =
  "text-[13.5px] font-medium text-oree bg-surface border-[1.5px] border-oree " +
  "px-3.5 py-2 rounded-full whitespace-nowrap shadow-reglage hover:bg-oree-fond";

const LIBELLE_THEME: Record<string, string> = {
  auto: "Thème",
  clair: "Clair",
  sombre: "Sombre",
};

export function Entete({ onglet }: { onglet: Onglet }) {
  const {
    q,
    setQ,
    theme,
    cycleTheme,
    decouverte,
    basculeDecouverte,
    decorG,
    decorD,
    setDecor,
  } = useEtat();

  const fichierG = useRef<HTMLInputElement>(null);
  const fichierD = useRef<HTMLInputElement>(null);

  const choisitDecor = (cote: "g" | "d") => {
    const actuel = cote === "g" ? decorG : decorD;
    if (actuel) {
      setDecor(cote, "");
      const inp = cote === "g" ? fichierG.current : fichierD.current;
      if (inp) inp.value = "";
    } else {
      (cote === "g" ? fichierG : fichierD).current?.click();
    }
  };

  const recoitDecor = (cote: "g" | "d", f: File | undefined) => {
    if (!f) return;
    setDecor(cote, URL.createObjectURL(f));
  };

  return (
    <header className="sticky top-0 z-20 bg-bg border-b border-bord shadow-[inset_0_3px_0_var(--color-accent)]">
      <div className="flex items-center gap-[9px] flex-wrap px-4 pt-3 pb-2">
        <span className="font-titre text-[23px] font-semibold tracking-[0.06em] text-indigo mr-auto">
          SENSIA
        </span>

        <button
          type="button"
          aria-pressed={!decouverte}
          onClick={basculeDecouverte}
          className={cx(
            REGLAGE,
            "bg-indigo! border-indigo! text-sur-indigo! font-semibold hover:opacity-90",
          )}
        >
          {decouverte ? "Voir en abonné" : "Revenir en découverte"}
        </button>

        {/* Le décor n'a de place qu'au-delà de la colonne de lecture. */}
        <button
          type="button"
          onClick={() => choisitDecor("g")}
          className={cx(REGLAGE, "hidden min-[981px]:inline-block")}
        >
          {decorG ? "Retirer gauche" : "Photo gauche"}
        </button>
        <button
          type="button"
          onClick={() => choisitDecor("d")}
          className={cx(REGLAGE, "hidden min-[981px]:inline-block")}
        >
          {decorD ? "Retirer droite" : "Photo droite"}
        </button>

        <button type="button" onClick={cycleTheme} className={REGLAGE}>
          {LIBELLE_THEME[theme]}
        </button>

        <input
          ref={fichierG}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => recoitDecor("g", e.target.files?.[0])}
        />
        <input
          ref={fichierD}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => recoitDecor("d", e.target.files?.[0])}
        />
      </div>

      {/* Bilan et facturation sont des pages de saisie : rien à filtrer. */}
      {SANS_RECHERCHE.includes(onglet) ? null : (
        <div className="px-4 pb-2.5">
          <input
            type="search"
            autoComplete="off"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Chercher une plante, un motif, un symptôme…"
            aria-label="Rechercher"
            className="w-full bg-surface border border-bord rounded-carte px-[17px] py-3.5 text-[16px] text-texte shadow-douce placeholder:text-texte-3"
          />
        </div>
      )}

      <nav
        aria-label="Sections"
        className="flex gap-1 px-3 pb-2.5 overflow-x-auto sans-barre"
      >
        {ROUTES.map((r) => {
          const actif = r.onglet === onglet;
          return (
            <Link
              key={r.onglet}
              href={r.chemin}
              aria-current={actif ? "page" : undefined}
              className={cx(
                "text-[14.5px] px-[15px] py-2 rounded-full whitespace-nowrap",
                actif
                  ? "bg-accent text-sur-indigo font-[560]"
                  : "text-texte-2 hover:text-texte",
              )}
            >
              {r.libelle}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
