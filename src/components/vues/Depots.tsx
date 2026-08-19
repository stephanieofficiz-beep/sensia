"use client";

import { useRef, useState } from "react";

import { Champ, Choix, Zone } from "@/components/ui/champs";
import {
  Action,
  CadreBloc,
  Groupe,
  Rien,
  TitreBloc,
} from "@/components/ui/primitives";
import { useEtat } from "@/etat/store";
import { TYPES_DEPOT } from "@/lib/constantes";
import type { Depot } from "@/lib/types";

/**
 * Ce que la personne dépose entre deux rendez-vous : un vocal, un mail,
 * une note du carnet. Le fichier reste sur l'appareil — un objet URL, rien
 * de plus. Deux champs seulement : ses mots, et ce que vous en retenez.
 */
function CarteDepot({ depot: d, index }: { depot: Depot; index: number }) {
  const { majDepot, retireDepot } = useEtat();
  const audio = d.mime.startsWith("audio");
  const image = d.mime.startsWith("image");

  return (
    <CadreBloc>
      <TitreBloc>
        {d.type}
        {d.date ? ` — ${d.date}` : ""}
      </TitreBloc>

      {audio && d.url ? (
        <audio controls src={d.url} className="w-full my-2" />
      ) : null}
      {image && d.url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img alt="" src={d.url} className="max-w-full rounded-lg my-2" />
      ) : null}
      {d.fichier && !audio && !image ? (
        <p className="text-[13px] text-texte-3 my-1.5">{d.fichier}</p>
      ) : null}

      <Zone
        titre="Ses mots"
        aide="Les phrases qui comptent, telles quelles"
        hauteur="min-h-[70px]"
        valeur={d.mots}
        onChange={(v) => majDepot(index, "mots", v)}
        className="mt-2.5 mb-2.5"
      />
      <Zone
        titre="Ce que j'en retiens"
        aide="Ce que vous entendez : le ton, l'hésitation, ce qui revient"
        hauteur="min-h-[70px]"
        valeur={d.retenu}
        onChange={(v) => majDepot(index, "retenu", v)}
        className="mb-0"
      />

      <Action secondaire onClick={() => retireDepot(index)} className="mt-2.5">
        Retirer ce dépôt
      </Action>
    </CadreBloc>
  );
}

export function Depots() {
  const { bilan, ajouteDepot } = useEtat();
  const [date, setDate] = useState("");
  const [type, setType] = useState(TYPES_DEPOT[0]);
  const fichier = useRef<HTMLInputElement>(null);

  const ajoute = () => {
    const f = fichier.current?.files?.[0];
    ajouteDepot({
      date,
      type,
      fichier: f ? f.name : "",
      mime: f ? f.type : "",
      url: f ? URL.createObjectURL(f) : "",
      mots: "",
      retenu: "",
    });
    setDate("");
    if (fichier.current) fichier.current.value = "";
  };

  return (
    <>
      <Groupe>Dépôts entre les rendez-vous</Groupe>
      <p className="text-[12.5px] text-texte-3 -mt-1.5 mb-3">
        Vocaux, e-mails, notes du carnet. Tout reste sur cet appareil — rien
        n&apos;est envoyé nulle part.
      </p>

      {bilan.depotsListe.length ? (
        bilan.depotsListe.map((d, i) => (
          <CarteDepot key={i} depot={d} index={i} />
        ))
      ) : (
        <Rien className="mb-3">Aucun dépôt enregistré.</Rien>
      )}

      <Champ
        titre="Ajouter un dépôt"
        placeholder="Date du dépôt — jj/mm"
        date="court"
        valeur={date}
        onChange={setDate}
      />
      <Choix valeur={type} options={TYPES_DEPOT} vide={false} onChange={setType} />
      <div className="mb-3.5">
        <input
          ref={fichier}
          type="file"
          accept="audio/*,image/*,.txt,.pdf,.eml"
          className="w-full bg-surface border border-bord rounded-carte px-[13px] py-[11px] text-[14px] text-texte-2 file:mr-3 file:rounded-full file:border file:border-bord file:bg-surface file:px-3 file:py-1 file:text-[13px] file:text-texte-2"
        />
      </div>
      <Action secondaire onClick={ajoute}>
        Ajouter au dossier
      </Action>
    </>
  );
}
