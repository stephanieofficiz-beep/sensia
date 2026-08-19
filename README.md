# Sensia

Base de connaissances du naturopathe — fiches de plantes et d'huiles
essentielles, motifs de consultation, lecture du terrain, états émotionnels,
bilan de séance, réseau d'orientation et facturation.

Portage du prototype en page unique (`sensia-prototype_19.html`) vers
**Next.js 15 · React 19 · Tailwind CSS v4 · TypeScript**, à l'identique du
système de design existant.

---

## Démarrer

```bash
npm install
npm run dev          # http://localhost:3000
```

Autres commandes :

```bash
npm run build        # build de production
npm run start        # sert le build
npm run lint         # ESLint
npm run typecheck    # tsc --noEmit
npm run verif        # vérifie la logique métier — 40 contrôles
```

`npm run verif` rejoue le filtre de sécurité, la recherche, le découpage des
cellules et l'assemblage de la synthèse sur des cas réels de la base. C'est le
garde-fou du portage : si une contre-indication cesse d'être repérée, il le dit.

Node 20.9 ou plus récent.

---

## Déployer sur Vercel

Le projet est un Next.js standard sans variable d'environnement ni service
externe : il se déploie sans configuration.

```bash
npm i -g vercel
vercel            # aperçu
vercel --prod     # production
```

Ou depuis l'interface Vercel : *New Project* → importer le dépôt Git →
*Deploy*. Le framework est détecté automatiquement (`Next.js`), la commande de
build est `npm run build`, le répertoire de sortie est géré par l'adaptateur.

Les sept pages sont **prérendues en statique** et servies depuis le CDN.

---

## Ce qui ne quitte jamais l'appareil

C'est une décision de conception, pas un oubli :

- **Aucune persistance.** Ni `localStorage`, ni cookie, ni base de données.
  Le dossier d'une personne disparaît à la fermeture de l'onglet — la page
  l'annonce, et un cabinet n'a pas à laisser des notes de séance dans le
  navigateur.
- **Aucun appel réseau.** La base de connaissances est embarquée dans le
  bundle ; l'application fonctionne hors ligne.
- **Les fichiers déposés** (vocaux, photos, notes) sont lus par le navigateur
  via un `URL.createObjectURL` local, libéré au retrait. Rien n'est téléversé.
- **Les polices** sont servies depuis le domaine (`next/font`), sans requête
  vers un tiers.

Si une persistance devient nécessaire un jour, elle doit être un choix
explicite de la praticienne, et le texte de la page changer en conséquence.

---

## Structure

```
src/
  app/                     routes (App Router), une par onglet
    globals.css            le système de design — jetons, thèmes, impression
    layout.tsx             polices, métadonnées, fournisseur d'état
    page.tsx               /              → Bilan
    motifs/                /motifs        → Motifs de consultation
    plantes/               /plantes       → Fiches
    terrain/               /terrain       → Tempéraments
    emotions/              /emotions      → États émotionnels et corps
    reseau/                /reseau        → Correspondants et provenance
    facturation/           /facturation   → Factures et suivi
  components/
    shell/                 coquille, en-tête, décor
    ui/                    primitives du système de design
    vues/                  le contenu de chaque onglet
    panneaux/              les panneaux de détail
  etat/store.tsx           l'état de travail, en mémoire uniquement
  lib/
    donnees.ts             chargement typé de la base
    types.ts               formes des données
    texte.ts               dates, montants, découpage des cellules
    recherche.ts           requête, synonymes, résolution des noms
    constantes.ts          vigilance, alertes, professions, sources
    pistes.ts              convergence des pistes et filtre de sécurité
    synthese.ts            assemblage du bilan et de la facture en texte
  data/                    la base de connaissances (JSON)
```

### La base de connaissances

| Fichier                  | Contenu                                        |
| ------------------------ | ---------------------------------------------- |
| `fiches.json`            | 210 fiches, 9 familles                         |
| `motifs.json`            | 10 sphères et leurs motifs de consultation     |
| `temperaments.json`      | 8 tempéraments — 4 hippocratiques, 4 nerveux   |
| `emotions.json`          | 10 états émotionnels                           |
| `corps.json`             | 15 zones du corps comme portes d'entrée        |
| `synonymes.json`         | 51 termes médicaux → vocabulaire de la base    |

Ces fichiers sont importés statiquement : les modifier suffit à mettre la
base à jour, sans toucher au code.

---

## Le système de design

Tout tient dans `src/app/globals.css`. Les jetons sont déclarés dans `@theme`,
ce qui les rend disponibles comme utilitaires Tailwind (`bg-surface`,
`text-texte-2`, `rounded-carte`, `font-titre`, `shadow-carte`…), puis
redéfinis par thème. Les utilitaires générés pointent sur `var()` : la
bascule clair / sombre est donc purement CSS, sans re-rendu React.

- **Thème** — `auto` (préférence du système), `clair`, `sombre`. Porté par
  `data-theme` sur `<html>`.
- **Une couleur par onglet** — `data-tab` sur la coquille redéfinit
  `--color-accent` ; le liseré de l'en-tête, les titres de section et les
  boutons d'action suivent la navigation sans un octet de JavaScript.
- **Deux familles** — Fraunces pour ce qui se lit (titres, noms latins,
  règles de pratique), Karla pour ce qui s'utilise.
- **Facture** — mise en page A4 en points typographiques, volontairement hors
  thème : une facture s'imprime en noir sur blanc.

---

## Ce que l'outil n'est pas

Une base de travail, pas une autorité. Le filtre de sécurité des pistes ne
voit que ce qui a été écrit dans l'anamnèse et coché dans la grille de
vigilance : il signale des points à vérifier, il ne valide rien. Les contenus
n'ont pas valeur d'avis médical, et une piste n'est jamais un protocole.
