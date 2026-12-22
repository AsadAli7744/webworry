"use client";

import { useEffect } from "react";

/**
 * Phones: the footer link columns start collapsed (tap a heading to open).
 * Desktop: they stay open and the headings are plain labels.
 * The links are always in the HTML, so crawlers still see them.
 */
export function FooterAccordion() {
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const sync = () => {
      document.querySelectorAll<HTMLDetailsElement>("footer details.f2-acc").forEach((el) => {
        el.open = !mq.matches;
      });
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return null;
}
