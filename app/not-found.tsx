import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Crest } from "@/components/Crest";

export const metadata: Metadata = {
  title: "Pàgina no trobada",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center px-6 py-12 md:px-8">
      <div className="flex items-center gap-4">
        <Crest className="h-12 w-8 shrink-0" />
        <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-brand-light">Error 404</span>
      </div>

      <h1 className="mt-6 font-display text-3xl font-black uppercase tracking-tight text-white md:text-4xl">
        Pàgina no trobada
      </h1>

      <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60">
        Aquesta adreça no existeix o ha canviat. Des de l&apos;inici trobaràs la botiga, els
        esdeveniments, la campanya de socis, la plantilla i el calendari de lliga.
      </p>

      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full border border-brand bg-brand px-6 py-3.5 text-xs font-bold uppercase tracking-wide text-white transition-transform hover:scale-[1.02]"
      >
        <ArrowLeft size={14} /> Tornar a l&apos;inici
      </Link>
    </main>
  );
}
