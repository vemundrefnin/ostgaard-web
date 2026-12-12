import type { Metadata } from "next";
import Image from "next/image";
import { VisningForm } from "@/components/visning-form";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book visning på Østgaard",
  description:
    "Kom og se lokalene, hagen og vielsesplassen med egne øyne. Visningen er uforpliktende og kostnadsfri, og vi svarer så fort vi kan.",
};

/**
 * Konverteringssiden: alle «Book visning»-knapper lander her. På telefon
 * kommer en kort hilsen fra Nina og Lars og så skjemaet med en gang. «Slik
 * foregår det» og kontaktinfo står etter skjemaet. På PC står skjemaet til
 * høyre og resten til venstre.
 */
const STEPS = [
  ["Send skjemaet", "Navn, e-post og en omtrentlig dato holder."],
  ["Vi svarer så fort vi kan", "Dere får forslag til tidspunkt, gjerne en ettermiddag eller lørdag."],
  ["Møt oss på gården", "Nina og Lars tar imot, og dere kan spørre om alt."],
];

export default function VisningPage() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl gap-x-16 px-5 pt-10 pb-14 lg:grid-cols-[1fr_minmax(0,1.25fr)] lg:pt-16 lg:pb-20">
        {/* Overskrift og hilsen */}
        <div>
          <p className="text-[0.62rem] tracking-[0.3em] uppercase text-primary">Book visning</p>
          <h1 className="mt-2.5 font-serif text-[clamp(1.75rem,1.2rem+2.4vw,3.2rem)] leading-[1.12] font-normal">
            Kom og se Østgaard med egne øyne
          </h1>
          <div className="mt-5 flex items-center gap-4">
            <div className="relative shrink-0 overflow-hidden" style={{ width: 76, aspectRatio: "370 / 434" }}>
              <Image src="/images/landing/nina-og-lars.jpg" alt="Nina og Lars Garder" fill className="object-cover" sizes="100px" />
            </div>
            <div>
              <p className="text-[0.85rem] leading-relaxed text-muted-foreground">
                Vi tar imot dere på gården, viser alt og svarer på det dere lurer på. Omtrent en
                time, uforpliktende og kostnadsfritt.
              </p>
              <p className="mt-1.5 font-serif text-[1.15rem] text-primary italic">Nina og Lars Garder</p>
            </div>
          </div>
        </div>

        {/* Skjemaet: rett under hilsenen på telefon, til høyre på PC */}
        <div className="mt-8 border bg-secondary/30 p-5 sm:p-8 lg:row-span-2 lg:mt-0 lg:self-start">
          <VisningForm />
        </div>

        {/* Slik foregår det, og kontakt */}
        <div className="mt-10">
          <p className="text-[0.62rem] tracking-[0.3em] uppercase text-primary">Slik foregår det</p>
          <ol className="mt-3">
            {STEPS.map(([h, t], i) => (
              <li key={h} className="grid grid-cols-[34px_1fr] gap-x-2.5 border-t py-3.5">
                <span className="row-span-2 font-serif text-[1.6rem] leading-none text-primary/70">{i + 1}</span>
                <p className="font-serif text-[1.15rem]">{h}</p>
                <p className="text-[0.85rem] text-muted-foreground">{t}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[0.85rem] leading-relaxed text-muted-foreground">
            Vil dere heller ringe eller skrive?{" "}
            <a href={SITE.phoneHref} className="text-foreground underline">
              {SITE.phone}
            </a>{" "}
            eller{" "}
            <a href={`mailto:${SITE.email}`} className="text-foreground underline">
              {SITE.email}
            </a>
            . Mandag til fredag kl. 9 til 15.
          </p>
        </div>
      </section>
    </main>
  );
}
