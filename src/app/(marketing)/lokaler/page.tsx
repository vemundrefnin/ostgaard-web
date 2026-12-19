import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { VenueGallery } from "@/components/venue-gallery";
import { VENUE_IMAGES } from "@/lib/lokaler-bilder";

/**
 * Lokalene på gården. Alle fem står som korte rader man kan åpne, så man ser
 * navnene med en gang uten å bla langt. Det som er med i prisen står på
 * /bryllup/pris, ikke her.
 */

export const metadata: Metadata = {
  title: "Lokaler på Østgaard | Gildehallen, Låvetoppen og Kurommet",
  description:
    "Velg lokalet som passer dagen deres på Østgaard: historiske Gildehallen (130 gjester), lyse Låvetoppen (150 gjester), paviljongen ved dammen, Kurommet (80 gjester) og Fru Østgaard. Book en kostnadsfri visning.",
};

/** Festlokalene holder åpent til 02:00. */
const VENUES: {
  name: string;
  capacity: string;
  text: string;
  outdoor: string | null;
  closes: string | null;
}[] = [
  {
    name: "Gildehallen",
    capacity: "Opptil 130 gjester",
    text: "Gårdens eldste rom, med tykke steinvegger fra 1600-tallet. Når lysene tennes og bordene er dekket, blir kvelden både høytidelig og lun.",
    outdoor: "Gårdshagen",
    closes: "02:00",
  },
  {
    name: "Låvetoppen",
    capacity: "Opptil 150 gjester",
    text: "Gårdens største og lyseste sal, med høyt under takbjelkene. Lysekronene og de hvite draperiene gjør rommet elegant, og det er god plass til dans når middagen er over.",
    outdoor: "Solvesthagen",
    closes: "02:00",
  },
  {
    name: "Paviljongen",
    capacity: "Rundt 200 gjester",
    text: "Vielsen ute ved dammen. Vi setter ut stoler etter hvor mange dere blir.",
    outdoor: "Ved dammen",
    closes: null,
  },
  {
    name: "Kurommet",
    capacity: "Opptil 80 gjester",
    text: "Et mellomstort rom for konfirmasjon, jubileum, minnestund og kurs.",
    outdoor: null,
    closes: null,
  },
  {
    name: "Fru Østgaard",
    capacity: "Opptil 60 gjester",
    text: "Vårt lille spiskammer, for afternoon tea, minnestund og mindre selskaper.",
    outdoor: null,
    closes: null,
  },
];

export default function LokalerPage() {
  return (
    <main>
      {/* Toppen: samme stil som forsiden, /bryllup og /bryllup/pris */}
      <section className="relative flex min-h-[56svh] items-end overflow-hidden text-cream lg:min-h-[64svh]">
        <Image
          src="/images/landing/gildehallen-fest.jpg"
          alt="Dekket bord under lysslyngene i Gildehallen mens festen er i gang"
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
          <p className="text-[0.62rem] tracking-[0.3em] uppercase text-[hsl(38_55%_74%)]">Lokaler</p>
          <h1 className="mt-2.5 max-w-3xl font-serif text-[clamp(1.9rem,1.2rem+3vw,4rem)] leading-[1.12] font-normal">
            Finn lokalet som passer dagen deres
          </h1>
          <p className="mt-3 max-w-xl text-[0.85rem] leading-relaxed text-cream/85 lg:text-[0.95rem]">
            Alle rommene har hver sin stemning. Dere har lokalet og tilhørende
            uteområde for dere selv hele dagen.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-5 pt-8 pb-12 lg:pt-12">
        {/* Lokalene som rader. Den første er åpen. */}
        <div className="border-t">
          {VENUES.map((v, i) => {
            const images = VENUE_IMAGES[v.name];
            return (
            <details key={v.name} className="group border-b" open={i === 0}>
              <summary className="grid cursor-pointer list-none grid-cols-[72px_1fr_auto] items-center gap-3.5 py-3 [&::-webkit-details-marker]:hidden">
                <div className="relative aspect-square overflow-hidden">
                  <Image src={images[0].src} alt="" fill className="object-cover" sizes="72px" />
                </div>
                <div>
                  <h2 className="font-serif text-[1.25rem] leading-tight font-normal">{v.name}</h2>
                  <p className="text-[0.84rem] text-muted-foreground">{v.capacity}</p>
                </div>
                <ChevronDown
                  aria-hidden
                  className="size-5 text-primary transition-transform group-open:rotate-180"
                />
              </summary>
              <div className="pb-6">
                <VenueGallery name={v.name} images={images} collage />
                <p className="mt-4 text-[0.9rem] leading-relaxed text-muted-foreground">{v.text}</p>
                <dl className="mt-4 flex flex-wrap gap-x-7 gap-y-3 text-[0.88rem]">
                  <div className="flex flex-col">
                    <dt className="text-[0.58rem] tracking-[0.2em] uppercase text-muted-foreground">Gjester</dt>
                    <dd>{v.capacity.replace("Opptil ", "Inntil ")}</dd>
                  </div>
                  {v.outdoor ? (
                    <div className="flex flex-col">
                      <dt className="text-[0.58rem] tracking-[0.2em] uppercase text-muted-foreground">Uteområde</dt>
                      <dd>{v.outdoor}</dd>
                    </div>
                  ) : null}
                  {v.closes ? (
                    <div className="flex flex-col">
                      <dt className="text-[0.58rem] tracking-[0.2em] uppercase text-muted-foreground">Åpent til</dt>
                      <dd>{v.closes}</dd>
                    </div>
                  ) : null}
                </dl>
              </div>
            </details>
            );
          })}
        </div>

        <p className="mt-6 text-[0.85rem] leading-relaxed text-muted-foreground">
          Vil dere ha et ekstra fint sted til portrettene? Herredstyresalen kan legges til.
        </p>
      </div>

      {/* Neste steg, oppå et bilde fra Låvetoppen */}
      <section className="relative overflow-hidden text-center text-cream">
        <Image
          src="/images/landing/lavetoppen-lysekroner.jpg"
          alt="Lysekroner og draperier i taket i Låvetoppen under festen"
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
            Se lokalene selv
          </h2>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-cream/85">
            Vi viser dere rundt i alle rommene. Kostnadsfritt og uforpliktende.
          </p>
          <a
            href="/visning"
            data-cta="Book visning (lokaler)"
            className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 border border-primary bg-primary px-[22px] text-[0.66rem] tracking-[0.22em] uppercase text-primary-foreground transition-colors hover:bg-primary/85"
          >
            Book gratis visning
          </a>
          <div>
            <Link
              href="/bryllup/pris"
              className="mt-4 inline-flex items-center gap-1.5 text-[0.66rem] tracking-[0.2em] uppercase text-[hsl(38_55%_74%)] hover:underline"
            >
              Hva er med i prisen? <ArrowRight className="size-3" />
            </Link>
          </div>
        </div>
      </section>

      <p className="mx-auto max-w-3xl px-5 py-4 text-xs text-muted-foreground">
        Foto: Birthe Havnes, Sara Kiserud, Æva Studio, Helene Nøkland Lund, Helena Christerdotter, Christina Aakervik og Erik Thomas Kirkman
      </p>
    </main>
  );
}
