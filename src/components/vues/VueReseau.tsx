"use client";

import { Champ, Choix, ChoixGroupe } from "@/components/ui/champs";
import {
  Action,
  Avis,
  CadreBloc,
  Compte,
  Groupe,
  Rien,
  TitreBloc,
  TitreSphere,
  Vide,
} from "@/components/ui/primitives";
import { useEtat } from "@/etat/store";
import {
  NUMERIQUE,
  PROFESSIONS,
  SENS_RELATION,
  SOURCES,
} from "@/lib/constantes";
import { motsDe, requete } from "@/lib/recherche";
import { plat } from "@/lib/texte";
import type { Contact } from "@/lib/types";

/* -------------------------------------------------------------------------
   D'où viennent les clients
   ------------------------------------------------------------------------- */

const CHIFFRE = "text-[22px] font-semibold mt-1";
const LABEL_TUILE = "text-[11px] tracking-[0.1em] uppercase font-[640]";

function Provenance() {
  const {
    provenances,
    saisieProvenance,
    setSaisieProvenance,
    ajouteProvenance,
  } = useEtat();

  const total = provenances.length;

  let corps: React.ReactNode;

  if (!total) {
    corps = (
      <p className="text-texte-3 text-[14.5px]">
        Rien de comptabilisé. Notez la réponse après chaque premier rendez-vous
        : au bout de vingt clients, vous saurez précisément où porter vos efforts
        — et où arrêter d’en dépenser.
      </p>
    );
  } else {
    const parSource: Record<string, number> = {};
    provenances.forEach((x) => {
      parSource[x.source] = (parSource[x.source] || 0) + 1;
    });

    const numerique = provenances.filter((x) =>
      NUMERIQUE.includes(x.source),
    ).length;
    const humain = total - numerique;

    // Qui vous adresse le plus de monde, nommément.
    const noms: Record<string, number> = {};
    provenances.forEach((x) => {
      if (x.detail) noms[x.detail] = (noms[x.detail] || 0) + 1;
    });
    const classes = Object.keys(noms)
      .sort((a, b) => noms[b] - noms[a])
      .slice(0, 6);

    corps = (
      <>
        <div className="flex gap-2.5 mb-3.5">
          <div className="flex-1 bg-support-fond rounded-carte px-3.5 py-3">
            <div className={`${LABEL_TUILE} text-support`}>Réseau humain</div>
            <div className={`${CHIFFRE} text-support`}>
              {Math.round((humain / total) * 100)} %
            </div>
            <div className="text-[12.5px] text-support">
              {humain} sur {total}
            </div>
          </div>
          <div className="flex-1 bg-indigo-fond rounded-carte px-3.5 py-3">
            <div className={`${LABEL_TUILE} text-indigo`}>Réseau numérique</div>
            <div className={`${CHIFFRE} text-indigo`}>
              {Math.round((numerique / total) * 100)} %
            </div>
            <div className="text-[12.5px] text-indigo">
              {numerique} sur {total}
            </div>
          </div>
        </div>

        <div className="text-[14.5px]">
          {Object.keys(parSource)
            .sort((a, b) => parSource[b] - parSource[a])
            .map((k) => (
              <div key={k} className="py-1 border-t border-bord">
                {k} — <strong>{parSource[k]}</strong>
              </div>
            ))}
        </div>

        {classes.length ? (
          <div className="mt-3.5 pt-2.5 border-t border-bord">
            <div className="text-[11.5px] tracking-[0.11em] uppercase text-texte-3 font-[640] mb-1.5">
              Qui vous adresse le plus de monde
            </div>
            {classes.map((n) => (
              <div key={n} className="text-[14.5px] py-[3px]">
                {n} — <strong>{noms[n]}</strong>
              </div>
            ))}
          </div>
        ) : null}
      </>
    );
  }

  return (
    <CadreBloc>
      <TitreBloc>D’où viennent vos clients</TitreBloc>
      {corps}
      <Choix
        titre="Ajouter une réponse"
        valeur={saisieProvenance.source}
        options={SOURCES}
        vide={false}
        onChange={(v) => setSaisieProvenance("source", v)}
        className="mt-3.5 mb-2"
      />
      <Champ
        valeur={saisieProvenance.detail}
        placeholder="Nom de la personne ou du réseau (facultatif)"
        onChange={(v) => setSaisieProvenance("detail", v)}
        className="mb-2"
      />
      <Action secondaire onClick={ajouteProvenance} className="mt-0 mb-0">
        Comptabiliser
      </Action>
    </CadreBloc>
  );
}

/* -------------------------------------------------------------------------
   Carnet d'adresses
   ------------------------------------------------------------------------- */

function CarteContact({ c, onRetire }: { c: Contact; onRetire: () => void }) {
  const lignes = [c.structure, c.adresse, c.tel, c.email].filter(Boolean);

  return (
    <CadreBloc>
      <div className="text-[16px] font-[560]">{c.nom}</div>
      <div className="text-[14px] text-texte-2 mb-1.5">{c.profession}</div>
      {lignes.length ? (
        <div className="text-[14px] text-texte-2 leading-[1.7]">
          {lignes.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </div>
      ) : null}
      {c.motif ? (
        <div className="text-[14px] mt-2">
          <strong>Pour quoi :</strong> {c.motif}
        </div>
      ) : null}
      <div className="text-[12.5px] text-texte-3 mt-1.5">{c.sens}</div>
      <Action secondaire onClick={onRetire} className="mt-2.5">
        Retirer
      </Action>
    </CadreBloc>
  );
}

export function VueReseau() {
  const {
    q,
    contacts,
    retireContact,
    saisieContact,
    setSaisieContact,
    ajouteContact,
  } = useEtat();

  const mots = motsDe(requete(q));
  const vus = contacts.filter(
    (c) =>
      !mots.length ||
      mots.some((w) =>
        plat(`${c.nom} ${c.profession} ${c.structure} ${c.motif}`).includes(w),
      ),
  );

  let liste: React.ReactNode;

  if (!contacts.length) {
    liste = (
      <Vide
        titre="Votre réseau est vide"
        texte="Ajoutez les personnes vers qui vous orientez, et celles qui vous adressent des clients. Ces contacts apparaîtront ensuite dans les fiches, au moment où une orientation est indiquée."
      />
    );
  } else if (!vus.length) {
    liste = <Rien>Aucun contact ne correspond.</Rien>;
  } else {
    liste = PROFESSIONS.map((g) => {
      const dedans = vus.filter((c) =>
        g.items.some((o) => o.t === c.profession),
      );
      if (!dedans.length) return null;
      return (
        <section key={g.g}>
          <TitreSphere>{g.g}</TitreSphere>
          {dedans.map((c) => (
            <CarteContact
              key={contacts.indexOf(c)}
              c={c}
              onRetire={() => retireContact(contacts.indexOf(c))}
            />
          ))}
        </section>
      );
    });
  }

  return (
    <div>
      <Compte>
        Aucune donnée enregistrée — tout disparaît si vous fermez la page.
      </Compte>

      <Provenance />
      {liste}

      <Groupe>Ajouter un contact</Groupe>
      <Champ
        titre="Nom et prénom"
        valeur={saisieContact.nom}
        onChange={(v) => setSaisieContact("nom", v)}
      />
      <ChoixGroupe
        titre="Profession ou rôle"
        valeur={saisieContact.profession}
        groupes={PROFESSIONS}
        onChange={(v) => setSaisieContact("profession", v)}
      />
      <Champ
        titre="Cabinet, pharmacie, structure"
        valeur={saisieContact.structure}
        onChange={(v) => setSaisieContact("structure", v)}
      />
      <Champ
        titre="Téléphone"
        valeur={saisieContact.tel}
        onChange={(v) => setSaisieContact("tel", v)}
      />
      <Champ
        titre="Courriel"
        valeur={saisieContact.email}
        onChange={(v) => setSaisieContact("email", v)}
      />
      <Champ
        titre="Adresse"
        valeur={saisieContact.adresse}
        onChange={(v) => setSaisieContact("adresse", v)}
      />
      <Champ
        titre="Pour quoi vous adressez-vous mutuellement"
        aide="Ce qui déclenche l’orientation, dans un sens comme dans l’autre"
        valeur={saisieContact.motif}
        onChange={(v) => setSaisieContact("motif", v)}
      />
      <Choix
        titre="Sens de la relation"
        valeur={saisieContact.sens}
        options={SENS_RELATION}
        vide={false}
        onChange={(v) => setSaisieContact("sens", v)}
      />
      <Action onClick={ajouteContact}>Ajouter au réseau</Action>

      <Avis>
        Ces contacts restent sur cet appareil. Deux points de vigilance : une
        orientation ne se rémunère pas — ni commission, ni rétrocession, la
        réciprocité suffit et se voit. Et si vous publiez un jour cette liste,
        demandez leur accord aux intéressés.
      </Avis>
    </div>
  );
}
