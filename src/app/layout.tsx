import type { Metadata, Viewport } from "next";
import { Fraunces, Karla } from "next/font/google";

import { Coquille } from "@/components/shell/Coquille";
import { FournisseurEtat } from "@/etat/store";

import "./globals.css";

/**
 * Deux familles seulement : Fraunces pour ce qui se lit — titres, noms
 * latins, règles de pratique —, Karla pour ce qui s'utilise.
 * Chargées par next/font : servies depuis le domaine, sans requête tierce.
 */
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--police-titre",
});

const karla = Karla({
  subsets: ["latin"],
  display: "swap",
  variable: "--police-ui",
});

export const metadata: Metadata = {
  title: "Sensia — base de connaissances du naturopathe",
  description:
    "Fiches de plantes et d'huiles essentielles, motifs de consultation, " +
    "lecture du terrain, bilan de séance et facturation — l'outil de travail " +
    "du naturopathe, sur son appareil et nulle part ailleurs.",
  applicationName: "Sensia",
  authors: [{ name: "Sensia" }],
  robots: { index: true, follow: true },
  openGraph: {
    title: "Sensia — base de connaissances du naturopathe",
    description:
      "Fiches, motifs, terrain, émotions, bilan de séance et facturation.",
    type: "website",
    locale: "fr_FR",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#4F46B8",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      data-theme="auto"
      className={`${fraunces.variable} ${karla.variable}`}
    >
      <body>
        <FournisseurEtat>
          <Coquille>{children}</Coquille>
        </FournisseurEtat>
      </body>
    </html>
  );
}
