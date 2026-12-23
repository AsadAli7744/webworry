"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { QuoteLink } from "./links";

/**
 * Quote button that stays at the bottom of the screen on phones.
 * It steps out of the way while any part of the home page hero is on screen,
 * because the hero already has its own "Get a quote" button.
 */
export function Dock() {
  const pathname = usePathname();

  useEffect(() => {
    const hero = document.querySelector(".hero");
    const body = document.body;
    if (!hero) {
      delete body.dataset.hero;
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) body.dataset.hero = "";
      else delete body.dataset.hero;
    });
    observer.observe(hero);
    return () => {
      observer.disconnect();
      delete body.dataset.hero;
    };
  }, [pathname]);

  return (
    <div className="dock">
      <QuoteLink>Get a quote</QuoteLink>
    </div>
  );
}
