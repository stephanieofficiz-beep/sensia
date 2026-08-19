import Link from "next/link";

export default function Introuvable() {
  return (
    <div className="bg-surface border border-dashed border-bord rounded-carte px-5 py-[26px] text-center">
      <h1 className="font-titre text-[18px] font-[560] mb-2">
        Cette page n&apos;existe pas
      </h1>
      <p className="text-[14px] text-texte-2 max-w-[42ch] mx-auto">
        Le lien mène ailleurs, ou la section a changé de nom.
      </p>
      <Link
        href="/"
        className="inline-block mt-4 text-[14px] text-accent font-[560]"
      >
        Revenir au bilan
      </Link>
    </div>
  );
}
