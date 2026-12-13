import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { upcomingEvents } from "@/lib/wix-events";

const FOOT_LABEL = "mb-1.5 text-[0.6rem] tracking-[0.2em] uppercase text-muted-foreground";

/** Åpner adressen i kartappen på telefonen, eller Google Maps på PC. */
const MAPS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `Østgaard, ${SITE.address.street}, ${SITE.address.postalCode} ${SITE.address.city}`,
)}`;

const SHORTCUTS = [
  { label: "Book visning", href: "/visning" },
  { label: "Hva koster et bryllup?", href: "/bryllup/pris" },
  { label: "Selskap og kurs", href: "/selskap" },
  { label: "Kommende arrangementer", href: "/#arrangementer" },
];

/**
 * Rammen rundt markedssidene: forsiden og undersidene som forgreiner seg fra
 * den. Innhold portert fra garder-ostgaard.no. Booking og billettsalg
 * (arrangementer, afternoon tea, visning) ligger fortsatt i det eksisterende
 * systemet og lenkes ut; disse sidene skal aldri erstatte de flytene.
 */

export default async function MarketingLayout({ children }: { children: ReactNode }) {
  // Uten kommende arrangementer er den delen skjult på forsiden, så lenkene
  // dit tas bort fra menyen og bunnen også. Samme kilde og mellomlager som forsiden.
  const showEvents = (await upcomingEvents(1)).length > 0;
  const shortcuts = showEvents ? SHORTCUTS : SHORTCUTS.filter((s) => s.href !== "/#arrangementer");

  return (
    <div className="mork min-h-screen bg-background pb-[calc(4rem+env(safe-area-inset-bottom))] text-foreground sm:pb-0">
      <SiteNav showEvents={showEvents} />

      {children}

      <footer id="kontakt" className="scroll-mt-16 border-t bg-secondary/40">
        <div className="mx-auto max-w-6xl">
          {/* Østgaard og de to viktigste handlingene */}
          <div className="border-b px-5 py-6 sm:flex sm:items-center sm:justify-between sm:gap-8">
            <Image
              src="/images/landing/logo-ostgaard-tekst.svg"
              alt="Østgaard"
              width={810}
              height={272}
              unoptimized
              className="h-10 w-auto"
            />
            <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-0 sm:w-[420px]">
              <a
                href={SITE.phoneHref}
                className="inline-flex min-h-[46px] items-center justify-center border border-primary bg-primary text-[0.6rem] tracking-[0.2em] uppercase text-primary-foreground transition-colors hover:bg-primary/85"
              >
                Ring oss
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex min-h-[46px] items-center justify-center border border-primary text-[0.6rem] tracking-[0.2em] uppercase text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Send e-post
              </a>
            </div>
          </div>

          <div className="sm:grid sm:grid-cols-3">
            <div className="border-b px-5 py-6 sm:border-b-0">
              <p className={FOOT_LABEL}>Kontakt</p>
              <p className="text-[0.9rem] leading-relaxed">
                <a href={`mailto:${SITE.email}`} className="hover:underline">
                  {SITE.email}
                </a>
                <br />
                <a href={SITE.phoneHref} className="hover:underline">
                  {SITE.phone}
                </a>
              </p>
              <p className="mt-1 text-[0.8rem] text-muted-foreground">Mandag til fredag kl. 9 til 15</p>
            </div>

            <div className="border-b px-5 py-6 sm:border-b-0">
              <p className={FOOT_LABEL}>Adresse</p>
              <p className="text-[0.9rem] leading-relaxed">
                {SITE.address.street}
                <br />
                {SITE.address.postalCode} {SITE.address.city}
              </p>
              <a
                href={MAPS_URL}
                className="mt-2 inline-flex items-center gap-1.5 text-[0.6rem] tracking-[0.2em] uppercase text-primary hover:underline"
              >
                Veibeskrivelse <ArrowRight className="size-3" />
              </a>
              <div className="mt-3 flex gap-[18px] text-[0.6rem] tracking-[0.2em] uppercase text-muted-foreground">
                <a href={SITE.social.instagram} className="transition-colors hover:text-foreground">
                  Instagram
                </a>
                <a href={SITE.social.facebook} className="transition-colors hover:text-foreground">
                  Facebook
                </a>
                <a href={SITE.social.linkedin} className="transition-colors hover:text-foreground">
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="px-5 py-6">
              <p className={FOOT_LABEL}>Snarveier</p>
              <ul>
                {shortcuts.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="flex items-center justify-between border-b py-2.5 text-[0.88rem] hover:text-primary"
                    >
                      {l.label} <ArrowRight className="size-3.5 text-primary" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t py-4 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {SITE.legalName}
        </div>
      </footer>
    </div>
  );
}
