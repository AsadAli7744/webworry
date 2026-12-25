"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  CHOICE_EVENT,
  readChoice,
  REOPEN_EVENT,
  saveChoice,
  startPixel,
  track,
} from "./pixel";

/** Meta (Facebook) Pixel. Asks before any tracking starts, then measures page views and contacts. */
export function MetaPixel() {
  const pathname = usePathname();
  const [asking, setAsking] = useState(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const update = () => {
      const choice = readChoice();
      setAsking(!choice);
      setAllowed(choice === "yes");
    };
    const reopen = () => setAsking(true);
    update();
    window.addEventListener(CHOICE_EVENT, update);
    window.addEventListener(REOPEN_EVENT, reopen);
    return () => {
      window.removeEventListener(CHOICE_EVENT, update);
      window.removeEventListener(REOPEN_EVENT, reopen);
    };
  }, []);

  useEffect(() => {
    if (!allowed) return;
    startPixel();
    track("PageView");
  }, [allowed, pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a");
      if (link && /^(https:\/\/wa\.me\/|mailto:)/.test(link.href)) {
        track("Contact");
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!asking) return null;
  return (
    <section className="ask-cookies" aria-label="Cookie choice">
      <p>
        May we use the Meta Pixel to see which ads bring people here? It sets
        cookies. The website works the same either way.{" "}
        <Link href="/privacy">Privacy</Link>
      </p>
      <div>
        <button
          type="button"
          className="btn line"
          onClick={() => saveChoice("no")}
        >
          No, thanks
        </button>
        <button
          type="button"
          className="btn line"
          onClick={() => saveChoice("yes")}
        >
          Allow
        </button>
      </div>
    </section>
  );
}

/** Lets a visitor change their mind. Used on the privacy page. */
export function CookieChoiceButton() {
  return (
    <button
      type="button"
      className="btn line"
      onClick={() => window.dispatchEvent(new Event(REOPEN_EVENT))}
    >
      Change your cookie choice
    </button>
  );
}
