"use client";

import { useEffect } from "react";

/**
 * Åpner nedtrekkslisten (<details>) som lenken peker på, for eksempel
 * /selskap#julebord fra båndet på forsiden. Uten en slik lenke er alle lukket.
 */
export function ApneFraLenke() {
  useEffect(() => {
    const apne = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
        el.scrollIntoView();
      }
    };
    apne();
    window.addEventListener("hashchange", apne);
    return () => window.removeEventListener("hashchange", apne);
  }, []);
  return null;
}
