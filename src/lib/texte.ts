/** Petites fonctions de texte partagées par toute l'application. */

/** Minuscules sans accents — la forme sur laquelle on compare et on cherche. */
export const plat = (s: string | undefined | null): string =>
  (s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036F]/g, "")
    .toLowerCase();

/** Saisie de date guidée : jj/mm, ou jj/mm/aaaa si `complet`. */
export function formateDate(v: string, complet: boolean): string {
  const d = (v || "").replace(/[^0-9]/g, "").slice(0, complet ? 8 : 4);
  if (complet && d.length >= 5)
    return d.slice(0, 2) + "/" + d.slice(2, 4) + "/" + d.slice(4);
  if (d.length >= 3) return d.slice(0, 2) + "/" + d.slice(2);
  return d;
}

/**
 * Découpe une cellule sur les virgules de premier niveau.
 * Les parenthèses portent les gardes — « Menthe poivrée (pas avant 6 ans) » —
 * et ne doivent jamais être coupées en deux.
 */
export function decoupe(cell: string | undefined | null): string[] {
  const out: string[] = [];
  let cur = "";
  let prof = 0;
  for (const c of cell || "") {
    if (c === "(") prof++;
    if (c === ")") prof--;
    if (c === "," && prof === 0) {
      out.push(cur.trim());
      cur = "";
    } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out.filter(Boolean);
}

/** Montant en euros, virgule décimale française. */
export const eur = (n: number): string =>
  (Math.round(n * 100) / 100).toFixed(2).replace(".", ",") + " €";

/** Lit un montant saisi à la main, virgule ou point. */
export function nombre(s: string | number | undefined | null): number {
  const n = parseFloat(
    String(s ?? "")
      .replace(",", ".")
      .replace(/[^0-9.]/g, ""),
  );
  return isNaN(n) ? 0 : n;
}

/** Date du jour au format jj/mm/aaaa. */
export function aujourdhui(): string {
  const d = new Date();
  return (
    String(d.getDate()).padStart(2, "0") +
    "/" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "/" +
    d.getFullYear()
  );
}

/** Numéro de facture : année en cours et compteur sur quatre chiffres. */
export const numeroFacture = (i: number): string =>
  String(new Date().getFullYear()) + "-" + String(i).padStart(4, "0");
