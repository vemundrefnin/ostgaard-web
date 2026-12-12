import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { VenueGallery, type GalleryImage } from "@/components/venue-gallery";

/**
 * Utevielse ved paviljongen. Toppbilde, et galleri man sveiper gjennom, fakta,
 * hva tillegget gir, og en kort guide som rader man trykker åpne. Utevielsen
 * er et tillegg til bryllupspakken, prisen står på /bryllup/pris.
 */

export const metadata: Metadata = {
  title: "Utevielse ved dammen på Østgaard | Slik blir dere viet utendørs",
  description:
    "Bli viet i paviljongen ved dammen på Østgaard, og få festen samme sted. Praktisk guide til utendørs vielse: prøvingsattest, valg av vigsler og plan B for vær.",
};

/** Alle bildene er tatt av Helena Christerdotter, unntatt der det står noe annet. */
const GALLERY: GalleryImage[] = [
  { src: "/images/landing/lokaler/paviljongen-12.jpg", alt: "Stoler satt ut til vielse foran paviljongen ved dammen" },
  { src: "/images/landing/lokaler/paviljongen-10.jpg", alt: "Vielse i paviljongen ved dammen" },
  { src: "/images/landing/lokaler/paviljongen-09.jpg", alt: "Utevielse ved paviljongen med gjester på plenen" },
  { src: "/images/landing/lokaler/paviljongen-14.jpg", alt: "Brudeparet kysser ved paviljongen", position: "50% 25%" }, // Birthe Havnes
  { src: "/images/landing/lokaler/paviljongen-15.jpg", alt: "Brudeparet ved dammen om høsten", position: "50% 25%" }, // Helene Nøkland Lund
  { src: "/images/landing/lokaler/paviljongen-11.jpg", alt: "Utevielse ved dammen sett ovenfra" },
];

const FACTS = [
  { label: "Sted", value: "Paviljongen ved dammen" },
  { label: "Gjester", value: "Inntil 200" },
  { label: "Vigsler", value: "Dere velger selv" },
];

const INCLUDED = [
  "Lydanlegg og mikrofon",
  "Stoler satt opp ved paviljongen",
  "Store parasoller i tilfelle regn",
  "Mulighet for vielse innendørs ved dårlig vær",
];

const GUIDE = [
  {
    title: "Ordne prøvingsattest",
    text: "Søk hos Skatteetaten, digitalt og gratis. Attesten gjelder i fire måneder, så søk når det nærmer seg.",
  },
  {
    title: "Velg vigsleren deres",
    text: "Humanistisk vigsler, prest eller en annen godkjent vigsler. Vi deler gjerne erfaringer fra andre par.",
  },
  {
    title: "Vi ordner det praktiske",
    text: "Stoler, lydanlegg og mikrofon står klart. Musikken til inngangen spiller vi av.",
  },
  {
    title: "Plan B ligger klar",
    text: "Store parasoller står ved paviljongen, og vielsen kan flyttes innendørs. Værplanen lager vi sammen på visningen.",
  },
];

export default function UtevielsePage() {
  return (
    <main>
      {/* Toppen: samme stil som /bryllup, /bryllup/pris og /lokaler */}
      <section className="relative flex min-h-[56svh] items-end overflow-hidden text-cream lg:min-h-[64svh]">
        <Image
          src="/images/landing/utevielse.jpg"
          alt="Utevielse i paviljongen ved dammen med gjestene på plenen"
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
              "linear-gradient(to bottom, hsl(80 14% 9% / .3), hsl(80 14% 9% / .15) 30%, hsl(80 14% 9% / .7) 60%, hsl(80 14% 9% / .94))",
          }}
        />
        {/* Bildet er lyst, så teksten får en svak skygge for å være lett å lese */}
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-24 pb-8 [text-shadow:0_1px_10px_hsl(80_14%_9%/.7)]">
          <p className="text-[0.62rem] tracking-[0.3em] uppercase text-[hsl(38_55%_74%)]">Utevielse</p>
          <h1 className="mt-2.5 max-w-3xl font-serif text-[clamp(1.9rem,1.2rem+3vw,4rem)] leading-[1.12] font-normal">
            Vielsen og festen på samme sted
          </h1>
          <p className="mt-3 max-w-xl text-[0.85rem] leading-relaxed text-cream/85 lg:text-[0.95rem]">
            Over halvparten av brudeparene våre vier seg her på gården, de fleste
            i paviljongen ved dammen. Etterpå går gjestene rett til aperitiffen.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl pt-6 pb-12 md:px-5 lg:pt-12">
        <VenueGallery name="paviljongen" images={GALLERY} />

        <div className="px-5 md:px-0">
          <dl className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-[0.88rem]">
            {FACTS.map((f) => (
              <div key={f.label} className="flex flex-col">
                <dt className="text-[0.58rem] tracking-[0.2em] uppercase text-muted-foreground">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-8 font-serif text-[1.25rem] leading-tight font-normal">
            Tillegg til bryllupspakken
          </h2>
          <ul className="mt-3 space-y-1.5 text-[0.88rem] leading-relaxed text-muted-foreground">
            {INCLUDED.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span aria-hidden className="mt-[0.6em] size-1 shrink-0 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>

          {/* Guiden som rader man trykker åpne. Den første er åpen. */}
          <p className="mt-10 text-[0.62rem] tracking-[0.3em] uppercase text-primary">Slik gjør dere det</p>
          <div className="mt-3 border-t">
            {GUIDE.map((step, i) => (
              <details key={step.title} className="group border-b" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3.5 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-serif text-[1.15rem] leading-tight font-normal">
                    <span className="mr-3 text-primary/75">{i + 1}</span>
                    {step.title}
                  </h3>
                  <ChevronDown
                    aria-hidden
                    className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="pb-4 text-[0.88rem] leading-relaxed text-muted-foreground">{step.text}</p>
              </details>
            ))}
          </div>
        </div>
      </div>

      {/* Neste steg, oppå et bilde av vielsen ved dammen */}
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
            Se paviljongen selv
          </h2>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-cream/85">
            Vi viser dere rundt. Kostnadsfritt og uforpliktende.
          </p>
          <a
            href="/visning"
            data-cta="Book visning (utevielse)"
            className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 border border-primary bg-primary px-[22px] text-[0.66rem] tracking-[0.22em] uppercase text-primary-foreground transition-colors hover:bg-primary/85"
          >
            Book gratis visning
          </a>
          <div>
            <Link
              href="/bryllup/pris"
              className="mt-4 inline-flex items-center gap-1.5 text-[0.66rem] tracking-[0.2em] uppercase text-[hsl(38_55%_74%)] hover:underline"
            >
              Hva koster utevielse? <ArrowRight className="size-3" />
            </Link>
          </div>
        </div>
      </section>

      <p className="mx-auto max-w-3xl px-5 py-4 text-xs text-muted-foreground">
        Foto: Helena Christerdotter, Birthe Havnes og Helene Nøkland Lund
      </p>
    </main>
  );
}
