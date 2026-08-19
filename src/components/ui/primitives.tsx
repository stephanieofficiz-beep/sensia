"use client";

import type { ReactNode } from "react";

/**
 * Les primitives du système de design, reprises jeton pour jeton du
 * prototype. Les valeurs typographiques sont volontairement exactes
 * (17,5 px, 560 de graisse, -0,005 em) : c'est ce réglage fin qui donne
 * à l'ensemble son calme.
 */

export const cx = (...c: (string | false | null | undefined)[]) =>
  c.filter(Boolean).join(" ");

/* -------------------------------------------------------------------------
   Cartes de liste
   ------------------------------------------------------------------------- */

const CARTE =
  "block w-full text-left bg-surface border border-bord rounded-carte " +
  "px-[15px] py-[13px] mb-2 shadow-carte transition-colors " +
  "hover:border-accent hover:shadow-carte-survol";

export function Carte({
  onClick,
  children,
  className,
}: {
  onClick?: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button type="button" onClick={onClick} className={cx(CARTE, className)}>
      {children}
    </button>
  );
}

export const NomCarte = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div
    className={cx(
      "font-titre text-[17.5px] font-[560] leading-[1.32] tracking-[-0.005em]",
      className,
    )}
  >
    {children}
  </div>
);

export const LatinCarte = ({ children }: { children: ReactNode }) => (
  <div className="font-bot italic text-[14px] text-texte-2 mt-px">
    {children}
  </div>
);

export const ResumeCarte = ({ children }: { children: ReactNode }) => (
  <div className="text-[14px] text-texte-2 mt-[2px]">{children}</div>
);

/* -------------------------------------------------------------------------
   Puces de famille — une teinte par discipline
   ------------------------------------------------------------------------- */

/**
 * Les classes sont écrites en toutes lettres : Tailwind lit les sources,
 * une classe composée à l'exécution ne serait jamais générée.
 */
const TEINTES: Record<string, string> = {
  aroma: "bg-aroma-fond text-aroma",
  phyto: "bg-phyto-fond text-phyto",
  gemmo: "bg-gemmo-fond text-gemmo",
  bach: "bg-bach-fond text-bach",
  homeo: "bg-homeo-fond text-homeo",
  micro: "bg-micro-fond text-micro",
  vita: "bg-vita-fond text-vita",
  compl: "bg-compl-fond text-compl",
  support: "bg-support-fond text-support",
  hippo: "bg-hippo-fond text-hippo",
  neuro: "bg-neuro-fond text-neuro",
  soleil: "bg-alerte-fond text-alerte",
  indigo: "bg-indigo-fond text-indigo",
};

export function Puce({
  teinte,
  children,
}: {
  teinte: keyof typeof TEINTES | string;
  children: ReactNode;
}) {
  return (
    <span
      className={cx(
        "text-[11px] px-2 py-[3px] rounded-full font-[560] tracking-[0.02em]",
        TEINTES[teinte] ?? TEINTES.phyto,
      )}
    >
      {children}
    </span>
  );
}

export const Etiquettes = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div className={cx("flex flex-wrap gap-1.5 mt-[9px]", className)}>
    {children}
  </div>
);

/* -------------------------------------------------------------------------
   Blocs de fiche
   ------------------------------------------------------------------------- */

export type TonBloc = "normal" | "danger" | "soleil" | "soleil-ok" | "emotion";

const FONDS: Record<TonBloc, string> = {
  normal: "bg-surface border-bord",
  danger: "bg-alerte-fond border-transparent",
  soleil: "bg-alerte-fond border-transparent",
  "soleil-ok": "bg-surface border-bord",
  emotion: "bg-indigo-fond border-transparent",
};

const TITRES: Record<TonBloc, string> = {
  normal: "text-texte-3",
  danger: "text-alerte",
  soleil: "text-alerte",
  "soleil-ok": "text-texte-3",
  emotion: "text-indigo",
};

const CORPS: Record<TonBloc, string> = {
  normal: "",
  danger: "text-alerte",
  soleil: "text-alerte",
  "soleil-ok": "text-texte-2",
  emotion: "text-indigo-texte",
};

export function CadreBloc({
  ton = "normal",
  className,
  children,
}: {
  ton?: TonBloc;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cx(
        "border rounded-carte px-[18px] py-4 mb-2.5 shadow-douce",
        FONDS[ton],
        className,
      )}
    >
      {children}
    </div>
  );
}

export function TitreBloc({
  ton = "normal",
  children,
}: {
  ton?: TonBloc;
  children: ReactNode;
}) {
  return (
    <h3
      className={cx(
        "text-[12px] tracking-[0.055em] font-semibold mb-[7px]",
        TITRES[ton],
      )}
    >
      {children}
    </h3>
  );
}

/** Un bloc titre + paragraphe. Ne rend rien si le texte est vide. */
export function Bloc({
  titre,
  texte,
  ton = "normal",
}: {
  titre: string;
  texte?: string | null;
  ton?: TonBloc;
}) {
  if (!texte) return null;
  return (
    <CadreBloc ton={ton}>
      <TitreBloc ton={ton}>{titre}</TitreBloc>
      <p className={cx("text-[15px]", CORPS[ton])}>{texte}</p>
    </CadreBloc>
  );
}

/* -------------------------------------------------------------------------
   Titres de section
   ------------------------------------------------------------------------- */

/** Titre de regroupement dans une liste (sphère, famille, groupe métier). */
export const TitreSphere = ({ children }: { children: ReactNode }) => (
  <h2 className="font-titre text-[15px] tracking-[0.01em] text-accent mt-6 mb-2.5 font-[560] first:mt-0.5">
    {children}
  </h2>
);

/** Séparateur de section dans un formulaire. */
export const Groupe = ({ children }: { children: ReactNode }) => (
  <div className="font-titre text-[15.5px] tracking-[0.005em] text-accent font-[640] mt-[26px] mb-3 pt-4 border-t border-bord first:mt-1 first:pt-0 first:border-t-0">
    {children}
  </div>
);

export const Compte = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <p className={cx("text-[12.5px] text-texte-3 mb-2.5", className)}>
    {children}
  </p>
);

export const Rien = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <p className={cx("text-texte-3 text-[14.5px]", className)}>{children}</p>
);

/** Le pied de page prudent : ce que l'outil ne prétend pas être. */
export const Avis = ({ children }: { children: ReactNode }) => (
  <p className="text-[12.5px] text-texte-3 leading-[1.55] pt-4 px-0.5 border-t border-bord mt-[18px]">
    {children}
  </p>
);

/** La règle de pratique, mise en exergue à la fin d'un panneau. */
export const Regle = ({ children }: { children: ReactNode }) => (
  <div className="bg-indigo-fond border-l-4 border-indigo rounded-carte px-5 py-4 mt-4 mb-2">
    <p className="font-titre italic text-[16.5px] leading-[1.55] text-indigo-texte">
      {children}
    </p>
  </div>
);

export function Vide({ titre, texte }: { titre: string; texte: string }) {
  return (
    <div className="bg-surface border border-dashed border-bord rounded-carte px-5 py-[26px] text-center">
      <h3 className="font-titre text-[18px] font-[560] mb-2">{titre}</h3>
      <p className="text-[14px] text-texte-2 max-w-[42ch] mx-auto">{texte}</p>
    </div>
  );
}

/* -------------------------------------------------------------------------
   En-tête de panneau
   ------------------------------------------------------------------------- */

export function EnteteFiche({
  sur,
  titre,
  latin,
  resume,
}: {
  sur?: ReactNode;
  titre: string;
  latin?: string;
  resume?: string;
}) {
  return (
    <div className="pt-1 pb-3.5 border-b border-bord mb-4">
      {sur}
      <h2 className="font-titre text-[29px] font-semibold leading-[1.18] tracking-[-0.012em]">
        {titre}
      </h2>
      {latin ? (
        <div className="font-bot italic text-[17px] text-texte-2 mt-[3px]">
          {latin}
        </div>
      ) : null}
      {resume ? (
        <div className="text-[16.5px] text-texte-2 mt-[5px]">{resume}</div>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------
   Actions
   ------------------------------------------------------------------------- */

export function Action({
  onClick,
  children,
  secondaire,
  className,
  type = "button",
}: {
  onClick?: () => void;
  children: ReactNode;
  secondaire?: boolean;
  className?: string;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={cx(
        "rounded-carte px-5 py-[13px] text-[15px] font-[560] w-full mt-1.5 mb-1",
        secondaire
          ? "bg-transparent text-accent border border-bord"
          : "bg-accent text-sur-indigo",
        className,
      )}
    >
      {children}
    </button>
  );
}

/** Bascule à deux ou trois positions, en pilules. */
export function Sous<T extends string>({
  valeur,
  options,
  onChange,
}: {
  valeur: T;
  options: { cle: T; libelle: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex gap-1.5 mt-0.5 mb-4">
      {options.map((o) => {
        const actif = o.cle === valeur;
        return (
          <button
            key={o.cle}
            type="button"
            aria-pressed={actif}
            onClick={() => onChange(o.cle)}
            className={cx(
              "text-[14px] px-[15px] py-2 rounded-full border",
              actif
                ? "bg-indigo border-indigo text-sur-indigo font-[560]"
                : "border-bord text-texte-2",
            )}
          >
            {o.libelle}
          </button>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------
   Sortie texte — synthèse, facture
   ------------------------------------------------------------------------- */

export const Sortie = ({ children }: { children: ReactNode }) => (
  <pre className="whitespace-pre-wrap font-mono text-[12.5px] leading-[1.65] bg-surface border border-bord rounded-carte p-[14px] mt-2.5 max-h-[340px] overflow-auto">
    {children}
  </pre>
);
