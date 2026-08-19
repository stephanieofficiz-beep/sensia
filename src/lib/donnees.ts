import fichesJson from "@/data/fiches.json";
import motifsJson from "@/data/motifs.json";
import temperamentsJson from "@/data/temperaments.json";
import emotionsJson from "@/data/emotions.json";
import corpsJson from "@/data/corps.json";
import synonymesJson from "@/data/synonymes.json";

import type {
  Emotion,
  Fiche,
  Sphere,
  Temperament,
  ZoneCorps,
} from "@/lib/types";

/**
 * La base est embarquée dans le bundle : elle ne change qu'avec une
 * publication, et l'application doit rester consultable hors ligne.
 */
export const FICHES = fichesJson as Fiche[];
export const MOTIFS = motifsJson as Sphere[];
export const TEMPS = temperamentsJson as Temperament[];
export const EMOS = emotionsJson as Emotion[];
export const CORPS = corpsJson as ZoneCorps[];

/** Termes médicaux courants → vocabulaire de la base. */
export const SYN = synonymesJson as Record<string, string>;
