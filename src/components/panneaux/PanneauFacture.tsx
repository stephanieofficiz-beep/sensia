"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { Action, EnteteFiche, Sortie } from "@/components/ui/primitives";
import { useEtat } from "@/etat/store";
import { factureTexte } from "@/lib/synthese";
import { aujourdhui, eur, nombre } from "@/lib/texte";
import type { Cabinet, Facture } from "@/lib/types";

/**
 * La facture papier. Elle sort volontairement du système de couleurs : une
 * facture s'imprime en noir sur blanc, quel que soit le thème à l'écran.
 * La mise en page est en points typographiques, dans la feuille globale.
 */
function FacturePapier({ x, c }: { x: Facture; c: Cabinet }) {
  const identite = [
    c.nom,
    c.activite,
    c.adresse,
    c.siret ? "SIRET : " + c.siret : "",
  ].filter(Boolean);

  return (
    <div className="fac">
      <div className="fac-tete">
        <div style={{ display: "flex", alignItems: "center", gap: "14pt" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            src="/logo-oree.png"
            style={{ height: "64pt", width: "auto" }}
          />
          <div>
            <div className="fac-marque">L&rsquo;Orée</div>
            <div className="fac-sous">
              {c.activite || "Naturopathie · Réflexologie"}
            </div>
          </div>
        </div>
        <div className="fac-num">
          <strong>Facture n° {x.num}</strong>
          Émise le {aujourdhui()}
        </div>
      </div>

      <div className="fac-cols">
        <div className="fac-col">
          <div className="fac-lab">Praticienne</div>
          {identite.length ? (
            identite.map((l, i) => (
              <div key={i}>{l}</div>
            ))
          ) : (
            <span style={{ color: "#999" }}>
              À compléter dans les paramètres du cabinet
            </span>
          )}
        </div>
        <div className="fac-col">
          <div className="fac-lab">Client</div>
          {x.client || "—"}
          {x.dateP ? <div>Prestation du {x.dateP}</div> : null}
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Désignation</th>
            <th className="d">Montant</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{x.prestation}</td>
            <td className="d">{eur(nombre(x.montant))}</td>
          </tr>
        </tbody>
      </table>

      <div className="fac-total">
        Total à régler : {eur(nombre(x.montant))}
      </div>

      <div className="fac-note">
        {c.mentionTVA ||
          "TVA non applicable, article 293 B du code général des impôts"}
        <br />
        {x.payee
          ? `Facture acquittée — règlement par ${x.paiement}.`
          : "Facture en attente de règlement."}
      </div>

      <div className="fac-note">
        Prestation de bien-être. Ne constitue ni un acte médical, ni un
        diagnostic, ni une prescription, et n&rsquo;est pas prise en charge par
        l&rsquo;Assurance maladie. Certaines mutuelles proposent un forfait
        dédié aux médecines douces : cette facture peut leur être transmise.
      </div>

      <div className="fac-pied">
        {c.nom || "L’Orée"}
        {c.adresse ? " · " + c.adresse : ""}
        {c.siret ? " · SIRET " + c.siret : ""}
      </div>
    </div>
  );
}

export function PanneauFacture({ facture }: { facture: Facture }) {
  const { cabinet, basculePayee, retireFacture } = useEtat();
  const [imprime, setImprime] = useState(false);
  const [cible, setCible] = useState<HTMLElement | null>(null);

  useEffect(() => setCible(document.getElementById("impression")), []);

  // La facture est montée dans la zone d'impression avant l'appel au
  // navigateur : sans ce délai, la page part à l'imprimante encore vide.
  useEffect(() => {
    if (!imprime) return;
    const t = window.setTimeout(() => {
      window.print();
      setImprime(false);
    }, 60);
    return () => window.clearTimeout(t);
  }, [imprime]);

  return (
    <>
      <EnteteFiche
        titre={facture.num}
        resume={`${facture.client || "sans nom"} · ${eur(nombre(facture.montant))}`}
      />
      <Sortie>{factureTexte(facture, cabinet)}</Sortie>

      <Action onClick={() => setImprime(true)}>
        Imprimer ou enregistrer en PDF
      </Action>
      <Action secondaire onClick={() => basculePayee(facture.num)}>
        {facture.payee
          ? "Marquer en attente de règlement"
          : "Marquer comme acquittée"}
      </Action>
      <Action secondaire onClick={() => retireFacture(facture.num)}>
        Supprimer cette facture
      </Action>

      {imprime && cible
        ? createPortal(<FacturePapier x={facture} c={cabinet} />, cible)
        : null}
    </>
  );
}
