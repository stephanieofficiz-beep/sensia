"use client";

import { Champ, Choix, Coche } from "@/components/ui/champs";
import {
  Action,
  CadreBloc,
  Carte,
  Compte,
  Groupe,
  NomCarte,
  ResumeCarte,
  TitreBloc,
} from "@/components/ui/primitives";
import { useEtat } from "@/etat/store";
import { CATEGORIES, PAIEMENTS, PRESTATIONS } from "@/lib/constantes";
import { eur, nombre } from "@/lib/texte";

/* -------------------------------------------------------------------------
   Suivi — ce qui est encaissé, ce qui ne l'est pas, et ce que ça coûtera
   ------------------------------------------------------------------------- */

const LABEL_SECTION =
  "text-[11.5px] tracking-[0.11em] uppercase text-texte-3 font-[640] mb-1.5";

function Recap() {
  const { factures, cabinet } = useEtat();

  if (!factures.length)
    return (
      <CadreBloc>
        <TitreBloc>Suivi</TitreBloc>
        <p className="text-texte-3 text-[15px]">Aucune facture enregistrée.</p>
      </CadreBloc>
    );

  const payees = factures.filter((x) => x.payee);
  const encaisse = payees.reduce((a, x) => a + nombre(x.montant), 0);
  const attente = factures
    .filter((x) => !x.payee)
    .reduce((a, x) => a + nombre(x.montant), 0);

  const parCat: Record<string, number> = {};
  payees.forEach((x) => {
    parCat[x.categorie] = (parCat[x.categorie] || 0) + nombre(x.montant);
  });

  const parMois: Record<string, number> = {};
  payees.forEach((x) => {
    // On regroupe sur mm/aaaa : les trois premiers caractères sont le jour.
    const m = (x.dateP || "").slice(3) || "sans date";
    parMois[m] = (parMois[m] || 0) + nombre(x.montant);
  });

  const bic = parCat["BIC — réflexologie"] || 0;
  const bnc = parCat["BNC — naturopathie"] || 0;
  const cotisations =
    (bic * nombre(cabinet.tauxBIC)) / 100 + (bnc * nombre(cabinet.tauxBNC)) / 100;
  const plafond = nombre(cabinet.plafond);

  return (
    <CadreBloc>
      <TitreBloc>Suivi</TitreBloc>
      <p className="text-[20px] font-semibold mb-1">{eur(encaisse)} encaissés</p>
      {attente ? (
        <p className="text-alerte text-[14.5px]">
          {eur(attente)} en attente de règlement
        </p>
      ) : null}

      <div className="mt-3 text-[14.5px]">
        {Object.keys(parCat)
          .sort()
          .map((k) => (
            <div key={k} className="py-0.5">
              {k} : <strong>{eur(parCat[k])}</strong>
            </div>
          ))}
      </div>

      <div className="mt-3 pt-2.5 border-t border-bord text-[14.5px]">
        <div className={LABEL_SECTION}>Par mois</div>
        {Object.keys(parMois)
          .sort()
          .map((k) => (
            <div key={k} className="py-0.5">
              {k} : {eur(parMois[k])}
            </div>
          ))}
      </div>

      <div className="mt-3 pt-2.5 border-t border-bord text-[14.5px]">
        Cotisations estimées : <strong>{eur(cotisations)}</strong>
        <div className="text-[12.5px] text-texte-3 mt-[3px]">
          Estimation à partir des taux saisis. Vérifiez-les : ils changent, et
          cette application ne les met pas à jour toute seule.
        </div>
        {plafond ? (
          <div className="mt-2">
            Cumul annuel : {eur(encaisse)} sur un plafond de {eur(plafond)} —{" "}
            <strong>{Math.round((encaisse / plafond) * 100)} %</strong>
          </div>
        ) : null}
      </div>
    </CadreBloc>
  );
}

/* -------------------------------------------------------------------------
   Facturation
   ------------------------------------------------------------------------- */

export function VueCompta() {
  const {
    factures,
    saisieFacture: s,
    setSaisieFacture,
    ajouteFacture,
    cabinet,
    setCabinet,
    ouvre,
  } = useEtat();

  return (
    <div>
      <Compte>
        Aucune donnée enregistrée — tout disparaît si vous fermez la page.
      </Compte>

      <Recap />

      <Groupe>Nouvelle facture</Groupe>
      <Champ
        titre="Client"
        aide="Nom et prénom"
        valeur={s.client}
        onChange={(v) => setSaisieFacture("client", v)}
      />
      <Champ
        titre="Date de la prestation"
        aide="jj/mm/aaaa"
        date="long"
        valeur={s.dateP}
        onChange={(v) => setSaisieFacture("dateP", v)}
      />
      <Choix
        titre="Prestation"
        valeur={s.prestation}
        options={PRESTATIONS}
        vide={false}
        onChange={(v) => setSaisieFacture("prestation", v)}
      />
      <Champ
        titre="Montant"
        aide="En euros"
        valeur={s.montant}
        onChange={(v) => setSaisieFacture("montant", v)}
      />
      <Choix
        titre="Catégorie"
        valeur={s.categorie}
        options={CATEGORIES}
        vide={false}
        onChange={(v) => setSaisieFacture("categorie", v)}
      />
      <Choix
        titre="Mode de règlement"
        valeur={s.paiement}
        options={PAIEMENTS}
        vide={false}
        onChange={(v) => setSaisieFacture("paiement", v)}
      />
      <Coche
        libelle="Facture acquittée"
        coche={s.payee}
        onChange={(v) => setSaisieFacture("payee", v)}
        className="mb-3"
      />
      <Action onClick={ajouteFacture}>Créer la facture</Action>

      {factures.length ? (
        <>
          <Groupe>Factures — {factures.length}</Groupe>
          {factures
            .slice()
            .reverse()
            .map((x) => (
              <Carte
                key={x.num}
                onClick={() => ouvre({ type: "facture", num: x.num })}
              >
                <NomCarte className="text-[15.5px]">
                  {x.num} — {x.client || "sans nom"}
                </NomCarte>
                <ResumeCarte>
                  {x.prestation} · {x.dateP || "sans date"} ·{" "}
                  {eur(nombre(x.montant))}
                  {x.payee ? "" : " · en attente"}
                </ResumeCarte>
              </Carte>
            ))}
        </>
      ) : null}

      <Groupe>Paramètres du cabinet</Groupe>
      <Champ
        titre="Nom et raison sociale"
        valeur={cabinet.nom}
        onChange={(v) => setCabinet("nom", v)}
      />
      <Champ
        titre="Adresse"
        valeur={cabinet.adresse}
        onChange={(v) => setCabinet("adresse", v)}
      />
      <Champ
        titre="SIRET"
        valeur={cabinet.siret}
        onChange={(v) => setCabinet("siret", v)}
      />
      <Champ
        titre="Activité"
        valeur={cabinet.activite}
        onChange={(v) => setCabinet("activite", v)}
      />
      <Champ
        titre="Mention de TVA"
        valeur={cabinet.mentionTVA}
        onChange={(v) => setCabinet("mentionTVA", v)}
      />
      <Champ
        titre="Plafond annuel applicable"
        aide="En euros — à vérifier, il est réévalué"
        valeur={cabinet.plafond}
        onChange={(v) => setCabinet("plafond", v)}
      />
      <Champ
        titre="Taux de cotisations BIC (%)"
        valeur={cabinet.tauxBIC}
        onChange={(v) => setCabinet("tauxBIC", v)}
      />
      <Champ
        titre="Taux de cotisations BNC (%)"
        valeur={cabinet.tauxBNC}
        onChange={(v) => setCabinet("tauxBNC", v)}
      />
    </div>
  );
}
