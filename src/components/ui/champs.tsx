"use client";

import type { ReactNode } from "react";

import { cx } from "@/components/ui/primitives";
import { formateDate } from "@/lib/texte";

/**
 * Les champs de saisie. Un seul style pour toute l'application : même
 * hauteur, même rayon, même bordure que les cartes — le formulaire ne
 * doit pas ressembler à un formulaire administratif.
 */

const SAISIE =
  "w-full bg-surface border border-bord rounded-carte px-[13px] py-[11px] " +
  "text-[15.5px] text-texte leading-[1.55] placeholder:text-texte-3";

export function Enveloppe({
  titre,
  aide,
  className,
  children,
}: {
  titre?: string;
  aide?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cx("mb-3.5", className)}>
      {titre ? (
        <label className="block text-[12.5px] tracking-[0.03em] text-texte-2 font-[560] mb-[5px]">
          {titre}
        </label>
      ) : null}
      {aide ? (
        <div className="text-[12.5px] text-texte-3 -mt-0.5 mb-1.5">{aide}</div>
      ) : null}
      {children}
    </div>
  );
}

/** Une ligne de texte. `date` guide la saisie jj/mm ou jj/mm/aaaa. */
export function Champ({
  titre,
  aide,
  valeur,
  onChange,
  date,
  className,
  placeholder,
}: {
  titre?: string;
  aide?: string;
  valeur: string;
  onChange: (v: string) => void;
  date?: "court" | "long";
  className?: string;
  placeholder?: string;
}) {
  return (
    <Enveloppe titre={titre} className={className}>
      <input
        type="text"
        value={valeur}
        placeholder={placeholder ?? aide ?? ""}
        inputMode={date ? "numeric" : undefined}
        maxLength={date ? (date === "long" ? 10 : 5) : undefined}
        onChange={(e) =>
          onChange(
            date ? formateDate(e.target.value, date === "long") : e.target.value,
          )
        }
        className={SAISIE}
      />
    </Enveloppe>
  );
}

/** Un paragraphe. L'aide sert de texte d'invite : elle guide la question. */
export function Zone({
  titre,
  aide,
  valeur,
  onChange,
  hauteur,
  className,
}: {
  titre?: string;
  aide?: string;
  valeur: string;
  onChange: (v: string) => void;
  hauteur?: string;
  className?: string;
}) {
  return (
    <Enveloppe titre={titre} className={className}>
      <textarea
        value={valeur}
        placeholder={aide ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className={cx(SAISIE, "resize-y", hauteur ?? "min-h-[120px]")}
      />
    </Enveloppe>
  );
}

export function Choix({
  titre,
  aide,
  valeur,
  options,
  onChange,
  vide = true,
  className,
}: {
  titre?: string;
  aide?: string;
  valeur: string;
  options: string[];
  onChange: (v: string) => void;
  /** Propose une option neutre en tête — inutile quand un défaut existe. */
  vide?: boolean;
  className?: string;
}) {
  return (
    <Enveloppe titre={titre} aide={aide} className={className}>
      <select
        value={valeur}
        onChange={(e) => onChange(e.target.value)}
        className={SAISIE}
      >
        {vide ? <option value="">—</option> : null}
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Enveloppe>
  );
}

/** Un menu déroulant regroupé par famille de métier. */
export function ChoixGroupe({
  titre,
  valeur,
  groupes,
  onChange,
}: {
  titre?: string;
  valeur: string;
  groupes: { g: string; items: { t: string }[] }[];
  onChange: (v: string) => void;
}) {
  return (
    <Enveloppe titre={titre}>
      <select
        value={valeur}
        onChange={(e) => onChange(e.target.value)}
        className={SAISIE}
      >
        {groupes.map((g) => (
          <optgroup key={g.g} label={g.g}>
            {g.items.map((o) => (
              <option key={o.t} value={o.t}>
                {o.t}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </Enveloppe>
  );
}

/* -------------------------------------------------------------------------
   Cases à cocher
   ------------------------------------------------------------------------- */

export const Coches = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div
    className={cx(
      "flex flex-col gap-2 bg-surface border border-bord rounded-carte px-[14px] py-3",
      className,
    )}
  >
    {children}
  </div>
);

export function Coche({
  libelle,
  coche,
  onChange,
  className,
}: {
  libelle: string;
  coche: boolean;
  onChange: (v: boolean) => void;
  className?: string;
}) {
  return (
    <label
      className={cx(
        "flex gap-2.5 items-start text-[14.5px] leading-[1.5] cursor-pointer",
        className,
      )}
    >
      <input
        type="checkbox"
        checked={coche}
        onChange={(e) => onChange(e.target.checked)}
        className="w-auto flex-none mt-[3px] accent-indigo"
      />
      <span>{libelle}</span>
    </label>
  );
}

const SOUSGROUPE =
  "text-[12.5px] tracking-[0.02em] text-accent font-[640] mt-3 mb-0.5 pt-2.5 " +
  "border-t border-bord first:mt-0 first:pt-0 first:border-t-0";

/** Une liste de cases simples. */
export function Liste({
  titre,
  aide,
  options,
  choisies,
  onToggle,
}: {
  titre: string;
  aide?: string;
  options: string[];
  choisies: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <Enveloppe titre={titre} aide={aide}>
      <Coches>
        {options.map((o) => (
          <Coche
            key={o}
            libelle={o}
            coche={choisies.includes(o)}
            onChange={() => onToggle(o)}
          />
        ))}
      </Coches>
    </Enveloppe>
  );
}

/** Une liste de cases rangées par groupe — la grille de vigilance. */
export function ListeGroupes({
  titre,
  aide,
  groupes,
  choisies,
  onToggle,
}: {
  titre: string;
  aide?: string;
  groupes: { groupe: string; items: { t: string }[] }[];
  choisies: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <Enveloppe titre={titre} aide={aide}>
      <Coches>
        {groupes.map((g) => (
          <div key={g.groupe} className="contents">
            <div className={SOUSGROUPE}>{g.groupe}</div>
            {g.items.map((o) => (
              <Coche
                key={o.t}
                libelle={o.t}
                coche={choisies.includes(o.t)}
                onChange={() => onToggle(o.t)}
              />
            ))}
          </div>
        ))}
      </Coches>
    </Enveloppe>
  );
}
