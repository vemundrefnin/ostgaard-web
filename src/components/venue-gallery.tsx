"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface GalleryImage {
  src: string;
  alt: string;
  /** Hvilken del av bildet som vises når det beskjæres, for eksempel "50% 30%". */
  position?: string;
}

/**
 * Bilder av ett lokale som man sveiper gjennom på telefon, eller blar i med
 * pilene på PC. Er det bare ett bilde, vises det uten piler og teller.
 */
export function VenueGallery({ name, images }: { name: string; images: GalleryImage[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const many = images.length > 1;

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + images.length) % images.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div
      className="relative"
      aria-roledescription={many ? "karusell" : undefined}
      aria-label={many ? `Bilder av ${name}` : undefined}
    >
      <div
        ref={track}
        onScroll={(e) => {
          const el = e.currentTarget;
          setActive(Math.round(el.scrollLeft / el.clientWidth));
        }}
        className="flex aspect-[16/10] snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((img, i) => (
          <div
            key={img.src}
            className="relative h-full w-full shrink-0 snap-start"
            aria-roledescription={many ? "bilde" : undefined}
            aria-label={many ? `${i + 1} av ${images.length}` : undefined}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover"
              style={{ objectPosition: img.position ?? "50% 50%" }}
              sizes="(min-width: 768px) 720px, 100vw"
            />
          </div>
        ))}
      </div>

      {many ? (
        <>
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            aria-label="Forrige bilde"
            className="absolute top-1/2 left-2 hidden size-9 -translate-y-1/2 items-center justify-center bg-[hsl(80_14%_9%/.55)] text-cream transition-colors hover:bg-[hsl(80_14%_9%/.8)] md:flex"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            aria-label="Neste bilde"
            className="absolute top-1/2 right-2 hidden size-9 -translate-y-1/2 items-center justify-center bg-[hsl(80_14%_9%/.55)] text-cream transition-colors hover:bg-[hsl(80_14%_9%/.8)] md:flex"
          >
            <ChevronRight className="size-5" />
          </button>
          <div className="pointer-events-none absolute right-0 bottom-0 left-0 flex items-center justify-between px-3 pt-6 pb-2.5 [background:linear-gradient(to_bottom,transparent,hsl(80_14%_9%/.6))]">
            {/* Prikker bare når det er få bilder, ellers blir raden for lang på telefon */}
            <div aria-hidden className="flex gap-1.5">
              {images.length <= 10
                ? images.map((img, i) => (
                    <span
                      key={img.src}
                      className={`size-1.5 rounded-full transition-colors ${i === active ? "bg-cream" : "bg-cream/40"}`}
                    />
                  ))
                : null}
            </div>
            <span className="text-[0.62rem] tracking-[0.2em] text-cream/85">
              {active + 1} / {images.length}
            </span>
          </div>
        </>
      ) : null}
    </div>
  );
}
