import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SITE } from "@/lib/site";
import { ApneFraLenke } from "@/components/apne-fra-lenke";
import { EVENTS } from "@/lib/landing/arrangementer";

/**
 * Alt utenom bryllup: kurs, fester, selskap og minnestunder. Båndet under
 * toppbildet på forsiden («Vi arrangerer også») lenker hit, og hvert stikkord
 * der lenker rett til sin seksjon (#kurs, #julebord osv.). Seksjonsnavnene
 * står i src/lib/landing/arrangementer.ts, så båndet og siden alltid henger
 * sammen. Anledningene er nedtrekkslister som alle er lukket til man trykker,
 * eller kommer inn via en lenke som /selskap#julebord.
 */

export const metadata: Metadata = {
  title: "Selskap, kurs og fest på Østgaard",
  description:
    "Kurs og konferanse, sommerfest, julebord, jubileum, konfirmasjon og minnestund på Østgaard i Halden. Samme vertskap, lokaler og kjøkken som i bryllupene.",
};

const H2 = "font-serif text-[clamp(1.45rem,1.1rem+1.8vw,2.4rem)] leading-[1.15] font-normal";
const BTN =
  "inline-flex min-h-[46px] items-center justify-center gap-2 border border-primary bg-primary px-[22px] text-[0.66rem] tracking-[0.22em] uppercase text-primary-foreground transition-colors hover:bg-primary/85";
const LINK = "inline-flex items-center gap-1.5 text-[0.66rem] tracking-[0.2em] uppercase text-primary hover:underline";

/** Ett bilde per anledning, valgt av Kirstine. `position` sier hvilken del av bildet
 * som vises i den brede rammen (vannrett %, loddrett %). */
const IMAGES: Record<string, { src: string; alt: string; position: string }> = {
  kurs: { src: "/images/landing/selskap/kurs.jpg", alt: "Fullsatt kurs i Låvetoppen med presentasjon på lerretet", position: "50% 53%" }, // Østgaard
  sommerfest: { src: "/images/landing/selskap/sommerfest-cowboy.jpg", alt: "Gjest med cowboyhatt springer over plenen foran låven", position: "50% 32%" }, // Sara Kiserud
  julebord: { src: "/images/landing/selskap/julebord.jpg", alt: "Fullt lokale med runde bord og lysslynger i Gildehallen", position: "50% 50%" }, // Sara Kiserud
  jubileum: { src: "/images/landing/selskap/jubileum.jpg", alt: "Etasjefat med kaker, blomster og levende lys", position: "50% 50%" }, // Birthe Havnes
  konfirmasjon: { src: "/images/landing/selskap/konfirmasjon.jpg", alt: "Langbord dekket med blomster og grønne servietter i Kurommet", position: "50% 47%" }, // Østgaard
  minnestund: { src: "/images/landing/selskap/minnestund.jpg", alt: "Dekket bord med lys og blomster i Gildehallen", position: "50% 56%" }, // Sara Kiserud
  annet: { src: "/images/landing/selskap/annet.jpg", alt: "Bord med store blomsterdekorasjoner og kaffekopper", position: "50% 72%" }, // Birthe Havnes
};

/** Det som står i tillegg til teksten i en anledning, som prikkpunkter. */
const EXTRAS: Record<string, string[]> = {
  kurs: ["Prosjektor, lerret, trådløst nett og mye mer"],
};

const ROOMS = [
  { name: "Gildehallen", capacity: "opptil 130 gjester" },
  { name: "Låvetoppen", capacity: "opptil 150 gjester" },
  { name: "Kurommet", capacity: "opptil 80 gjester" },
  { name: "Fru Østgaard", capacity: "opptil 60 gjester" },
];

export default function SelskapPage() {
  return (
    <main className="text-[15px] leading-[1.62] lg:text-base">
      {/* Toppen */}
      <section className="relative flex min-h-[52svh] items-end overflow-hidden text-cream">
        <Image
          src="/images/landing/lavetoppen-dekket.jpg"
          alt="Låvetoppen dekket til fest med runde bord, blomster og lysekrone"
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
              "linear-gradient(to bottom, hsl(80 14% 9% / .35), hsl(80 14% 9% / .15) 40%, hsl(80 14% 9% / .92))",
          }}
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-24 pb-8">
          <p className="text-[0.62rem] tracking-[0.3em] uppercase text-[hsl(38_55%_74%)]">
            Vi arrangerer også
          </p>
          <h1 className="mt-2.5 font-serif text-[clamp(1.9rem,1.2rem+3vw,4rem)] leading-[1.12] font-normal">
            Selskap, kurs og fest på Østgaard
          </h1>
          <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-cream/90">
            Samme vertskap, samme lokaler og samme kjøkken som i bryllupene, hele året.
          </p>
        </div>
      </section>

      {/* Anledningene som nedtrekkslister, alle lukket. #kurs, #julebord osv. åpner riktig liste. */}
      <ApneFraLenke />
      <section className="mx-auto max-w-3xl px-5 pt-10 pb-12 lg:pt-16">
        <p className="text-[0.62rem] tracking-[0.3em] uppercase text-primary">Hva skal dere feire?</p>
        <h2 className={`mt-2 ${H2}`}>Velg anledning</h2>
        <div className="mt-4 border-t">
          {/* Bryllup øverst, som lenke videre til bryllupssidene i stedet for en liste. */}
          <Link
            href="/bryllup"
            className="flex items-center justify-between gap-3 border-b py-4"
            data-cta="Selskap: bryllup"
          >
            <span className="font-serif text-[1.2rem] lg:text-[1.4rem]">Bryllup</span>
            <ArrowRight aria-hidden className="size-4 shrink-0 text-primary" />
          </Link>
          {EVENTS.map((e) => {
            const img = IMAGES[e.id];
            return (
              <details key={e.id} id={e.id} className="group scroll-mt-20 border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 [&::-webkit-details-marker]:hidden">
                  <span className="font-serif text-[1.2rem] lg:text-[1.4rem]">{e.title}</span>
                  <ChevronDown className="size-4 shrink-0 text-primary transition-transform group-open:rotate-180" />
                </summary>
                <div className="pb-6">
                  {img && (
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        className="object-cover"
                        style={{ objectPosition: img.position }}
                        sizes="(min-width: 768px) 720px, 100vw"
                      />
                    </div>
                  )}
                  {e.season && (
                    <p className="mt-4 text-[0.62rem] tracking-[0.3em] uppercase text-primary">{e.season}</p>
                  )}
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{e.text}</p>
                  {EXTRAS[e.id] && (
                    <ul className="mt-3 space-y-1 text-[0.95rem] text-muted-foreground">
                      {EXTRAS[e.id].map((x) => (
                        <li key={x} className="flex gap-2.5">
                          <span aria-hidden className="mt-[0.6em] size-[5px] shrink-0 rounded-full bg-primary" />
                          {x}
                        </li>
                      ))}
                    </ul>
                  )}
                  <a
                    href={`/visning?type=${e.formType}`}
                    className={`mt-4 ${BTN}`}
                    data-cta={`Selskap: forespørsel ${e.label}`}
                  >
                    Send forespørsel
                  </a>
                </div>
              </details>
            );
          })}
        </div>
      </section>

      {/* Lokalene */}
      <section className="border-t bg-secondary">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <p className="text-[0.62rem] tracking-[0.3em] uppercase text-primary">Lokalene</p>
            <h2 className={`mt-2 ${H2}`}>Et lokale for hver anledning</h2>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">
              Vi finner lokalet som passer antallet og anledningen, og setter opp
              bord, meny og program etter ønske. Lokalene kan bookes hver for seg
              eller sammen, så det er plass til store følger også.
            </p>
            <Link href="/lokaler" className={`mt-5 ${LINK}`}>
              Se alle lokalene <ArrowRight className="size-3" />
            </Link>
          </div>
          <ul>
            {ROOMS.map((r) => (
              <li
                key={r.name}
                className="flex items-baseline justify-between gap-4 border-b py-3 font-serif text-[1.12rem]"
              >
                <span>{r.name}</span>
                <span className="font-sans text-[0.85rem] text-muted-foreground">{r.capacity}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Avslutning */}
      <section className="mx-auto max-w-3xl px-5 py-16 text-center">
        <h2 className={H2}>Fortell oss hva dere planlegger</h2>
        <p className="mx-auto mt-3 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
          Vi svarer så fort vi kan med forslag til lokale, meny og pris. Haster det,
          eller vil dere heller snakke med oss, ring{" "}
          <a href={SITE.phoneHref} className="text-foreground underline">
            {SITE.phone}
          </a>
          .
        </p>
        <a href="/visning?type=ANNET" className={`mt-6 ${BTN}`} data-cta="Selskap: forespørsel nederst">
          Send forespørsel
        </a>
      </section>

      <p className="mx-auto max-w-6xl px-5 py-4 text-xs text-muted-foreground">Foto: Æva Studio, Birthe Havnes og Sara Kiserud</p>
    </main>
  );
}
