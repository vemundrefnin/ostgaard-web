/**
 * REDIRECT-KONTRAKTEN for garder-ostgaard.no.
 *
 * Dagens garder-ostgaard.no (Wix) har innlenker fra andre nettsteder, sosiale
 * medier, QR-koder og Googles indeks. Når domenet pekes mot denne siden skal
 * HVER gammel URL svare med permanent redirect, aldri 404. Kilden er Wix-
 * sitemapene (pages-sitemap.xml + event-pages-sitemap.xml, hentet 2026-08-20):
 * 23 sider + ~68 /event-details/*-URL-er (dekkes av wildcard).
 *
 * Reglene:
 *  - Rader FJERNES aldri. Mål OPPGRADERES når en ekte underside bygges
 *    (f.eks. overnatting → /overnatting den dagen siden finnes).
 *  - Hver destinasjon (uten #anker) må være en side som finnes i src/app.
 *    Testen i legacy-redirects.test.ts feiler ellers.
 *  - Kjør `npm run check:redirects -- <base-url>` før domenebyttet: den
 *    besøker hver gammel sti og feiler på 404.
 *  - Kilder med æøå må stå URL-enkodet, Next matcher den enkodede stien.
 */
import { WIX_URL } from "./site";

export interface Redirect {
  source: string;
  destination: string;
  permanent: boolean;
}

export const LEGACY_REDIRECTS: Redirect[] = [
  // Bryllup og lokaler. /bryllup, /lokaler og /utevielse er nå ekte sider på
  // samme sti; radene står for kontraktens skyld og filtreres bort av
  // activeRedirects() så de ikke blir en evig løkke.
  { source: "/bryllup", destination: "/bryllup", permanent: true },
  // /bryllup/intimt fantes på den nye siden fram til desember 2026, men ble
  // fjernet fordi Østgaard satser på større bryllup.
  { source: "/bryllup/intimt", destination: "/bryllup", permanent: true },
  { source: "/lokaler", destination: "/lokaler", permanent: true },
  { source: "/kopi-av-lokaler", destination: "/lokaler", permanent: true },
  { source: "/kopi-av-lokaler-1", destination: "/lokaler", permanent: true },
  { source: "/utevielse", destination: "/utevielse", permanent: true },

  // Om gården. /om-oss er nå en ekte side på samme sti.
  { source: "/om-oss", destination: "/om-oss", permanent: true },
  { source: "/general-clean", destination: "/om-oss", permanent: true },

  // Utstillinger (about-1 var «VELKOMMEN TIL EKSKLUSIVE UTSTILLINGER»-målet)
  { source: "/about-1", destination: "/#arrangementer", permanent: true },
  { source: "/kopi-av-galleri", destination: "/#arrangementer", permanent: true },

  // Arrangementer og billetter. Wildcarden dekker alle ~68 event-URL-ene.
  { source: "/event-list", destination: "/#arrangementer", permanent: true },
  { source: "/event-details/:slug*", destination: "/#arrangementer", permanent: true },

  // Afternoon tea-booking i Wix. Fanges av Google og må følge med ved flyttingen.
  { source: "/service-page/:slug*", destination: "/#arrangementer", permanent: true },
  { source: "/booking-calendar/:slug*", destination: "/#arrangementer", permanent: true },

  // Fru Østgaard, mat og gavekort
  { source: "/food-and-drinks", destination: "/selskap", permanent: true },
  { source: "/kopi-av-mat-og-drikke-1", destination: "/selskap", permanent: true },
  { source: "/kopi-av-mat-og-drikke-2", destination: "/selskap", permanent: true },
  { source: "/gift-card", destination: "/#arrangementer", permanent: true },

  // Bedrift
  { source: "/for-bedrifter", destination: "/selskap#kurs", permanent: true },

  // Overnatting. Gården har ikke overnatting selv; hotellavtalen står på
  // /bryllup («Gjør det til en helg»). Oppgraderes hvis /overnatting bygges.
  { source: "/sov-p%C3%A5-%C3%B8stgaard", destination: "/bryllup", permanent: true },
  { source: "/kopi-av-sov-p%C3%A5-%C3%B8stgaard", destination: "/bryllup", permanent: true },
  { source: "/kopi-av-sov-p%C3%A5-%C3%B8stgaard-1", destination: "/bryllup", permanent: true },
  { source: "/kopi-av-overnatting", destination: "/bryllup", permanent: true },

  // Feiringer og kontakt/booking
  { source: "/livets-begivenheter", destination: "/selskap", permanent: true },
  { source: "/contact-10", destination: "/visning", permanent: true },
  { source: "/book-online", destination: "/#kontakt", permanent: true },

  // Stiene sidene hadde mens de lå under /landing i kjøreplan-appen
  // (plan.garder-ostgaard.no). Delt i e-post og Slack før flyttingen.
  { source: "/landing", destination: "/", permanent: true },
  { source: "/landing/:path*", destination: "/:path*", permanent: true },
];

/**
 * Stier som er kjøpsflyter på Wix (billetter, gavekort, booking). Når Wix
 * har fått egen adresse (NEXT_PUBLIC_WIX_URL), sendes de dit med stien
 * intakt, så en billettlenke i en e-post fortsatt virker etter domenebyttet.
 * Visningsskjemaet (/contact-10) følger ikke med: det skal bo her.
 */
const WIX_FLOWS = [
  "/event-list",
  "/event-details/:slug*",
  "/service-page/:slug*",
  "/booking-calendar/:slug*",
  "/gift-card",
  "/book-online",
];

const WIX_ORIGINAL = "https://www.garder-ostgaard.no";

/** Radene Next faktisk skal sette opp: alt som ikke peker på seg selv. */
export function activeRedirects(wixUrl: string = WIX_URL): Redirect[] {
  const wixMoved = wixUrl.replace(/\/$/, "") !== WIX_ORIGINAL;
  return LEGACY_REDIRECTS.filter((r) => r.source !== r.destination).map((r) =>
    wixMoved && WIX_FLOWS.includes(r.source)
      ? { ...r, destination: `${wixUrl.replace(/\/$/, "")}${r.source}` }
      : r
  );
}
