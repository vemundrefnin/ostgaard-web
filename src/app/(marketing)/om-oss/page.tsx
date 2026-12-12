import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Om Østgaard, skrevet som en hilsen fra Nina og Lars Garder. Den gamle
 * Wix-adressen /om-oss er den samme, så gamle lenker og Google-treff havner
 * rett her.
 *
 * Merk: 1636 gjelder lokalene. Når gården ble familieeid skal ikke stå her,
 * bruk «7. generasjon».
 */

export const metadata: Metadata = {
  title: "Om oss | Feiring og sammenkomster siden 1636",
  description:
    "Østgaard i Halden har vært stedet for feiring og sammenkomster siden 1636. I dag drives gården av 7. generasjon, Nina og Lars Garder, sammen med sine fire barn.",
};

const FACTS = [
  { value: "1636", label: "Lokalene bygges" },
  { value: "7.", label: "generasjon" },
  { value: "500+", label: "feiringer" },
];

export default function OmOssPage() {
  return (
    <main>
      {/* Toppen: samme stil som de andre markedssidene */}
      <section className="relative flex min-h-[52svh] items-end overflow-hidden text-cream lg:min-h-[60svh]">
        <Image
          src="/images/landing/lokaler/gildehallen-03.jpg"
          alt="Den grønne døren i Gildehallen pyntet med en bue av blomster"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, hsl(80 14% 9% / .3), hsl(80 14% 9% / .1) 40%, hsl(80 14% 9% / .92))",
          }}
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-24 pb-8">
          <p className="text-[0.62rem] tracking-[0.3em] uppercase text-[hsl(38_55%_74%)]">Om Østgaard</p>
          <h1 className="mt-2.5 max-w-3xl font-serif text-[clamp(1.9rem,1.2rem+3vw,4rem)] leading-[1.12] font-normal">
            Velkommen til oss
          </h1>
        </div>
      </section>

      {/* Hilsenen fra familien */}
      <section className="mx-auto max-w-2xl px-5 pt-10 pb-8 lg:pt-16">
        <div className="space-y-4 font-serif text-[1.2rem] leading-[1.55] italic lg:text-[1.4rem]">
          <p>
            Lokalene våre ble bygget i 1636, og siden den gang har gården vært
            et sted der folk samles for å feire. Vi er 7. generasjon som tar
            imot gjester her, og vi har med oss våre fire barn i driften.
          </p>
          <p>
            Det beste vi vet er å se en dag vi har planlagt sammen med dere,
            bli akkurat slik dere ønsket.
          </p>
        </div>
        <div className="mt-6 flex items-center gap-5">
          {/* Bildet er bare 370 px bredt, så det vises lite for å holde seg skarpt */}
          <div className="relative shrink-0 overflow-hidden" style={{ width: 130, aspectRatio: "370 / 434" }}>
            <Image
              src="/images/landing/nina-og-lars.jpg"
              alt="Nina og Lars Garder"
              fill
              className="object-cover"
              sizes="150px"
            />
          </div>
          <p className="font-serif text-[1.35rem] leading-snug text-primary italic">Nina og Lars Garder</p>
        </div>
      </section>

      {/* Tre tall */}
      <section className="mx-auto max-w-2xl px-5 pb-10">
        <dl className="grid grid-cols-3 border-y py-5 text-center">
          {FACTS.map((f) => (
            <div key={f.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-[0.6rem] tracking-[0.16em] uppercase text-muted-foreground">{f.label}</dt>
              <dd className="font-serif text-[1.75rem] leading-none text-primary lg:text-[2.2rem]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* To bilder fra gården */}
      <section className="mx-auto max-w-4xl md:px-5">
        <div className="grid grid-cols-2 gap-1.5">
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src="/images/landing/lokaler/paviljongen-04.jpg"
              alt="Paviljongen speiler seg i dammen"
              fill
              className="object-cover"
              sizes="(min-width: 896px) 440px, 50vw"
            />
          </div>
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src="/images/landing/hovedhuset-regnbue.jpg"
              alt="Hovedhuset på Østgaard med regnbue over"
              fill
              className="object-cover"
              sizes="(min-width: 896px) 440px, 50vw"
            />
          </div>
        </div>
        <p className="px-5 pt-3 pb-12 text-[0.85rem] text-muted-foreground md:px-0">
          Gården ligger i Halden, rett over én time fra Oslo.
        </p>
      </section>

      {/* Neste steg, oppå et bilde fra dammen */}
      <section className="relative overflow-hidden text-center text-cream">
        <Image
          src="/images/landing/lokaler/paviljongen-11.jpg"
          alt="Utevielse ved dammen sett ovenfra"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, hsl(80 14% 9% / .6), hsl(80 14% 9% / .88))" }}
        />
        <div className="relative mx-auto max-w-2xl px-5 py-16 lg:py-24">
          <p className="text-[0.62rem] tracking-[0.3em] uppercase text-[hsl(38_55%_74%)]">Neste steg</p>
          <h2 className="mt-2.5 font-serif text-[clamp(1.55rem,1.1rem+2.2vw,3.1rem)] leading-[1.14] font-normal">
            Kom og hils på oss
          </h2>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-cream/85">
            Vi viser dere rundt. Kostnadsfritt og uforpliktende.
          </p>
          <a
            href="/visning"
            data-cta="Book visning (om oss)"
            className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 border border-primary bg-primary px-[22px] text-[0.66rem] tracking-[0.22em] uppercase text-primary-foreground transition-colors hover:bg-primary/85"
          >
            Book gratis visning
          </a>
          <div>
            <Link
              href="/lokaler"
              className="mt-4 inline-flex items-center gap-1.5 text-[0.66rem] tracking-[0.2em] uppercase text-[hsl(38_55%_74%)] hover:underline"
            >
              Se lokalene <ArrowRight className="size-3" />
            </Link>
          </div>
        </div>
      </section>

      <p className="mx-auto max-w-3xl px-5 py-4 text-xs text-muted-foreground">
        Foto: Birthe Havnes, Sara Kiserud og Helena Christerdotter
      </p>
    </main>
  );
}
