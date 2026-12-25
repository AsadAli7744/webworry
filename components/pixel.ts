import { site } from "@/data/site";

/** The visitor's cookie choice, kept in their own browser. */
const KEY = "webworry:tracking";
export const CHOICE_EVENT = "webworry:tracking-choice";
export const REOPEN_EVENT = "webworry:tracking-reopen";
export type Choice = "yes" | "no";

type Pixel = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Pixel;
  loaded: boolean;
  version: string;
};
declare global {
  interface Window {
    fbq?: Pixel;
    _fbq?: Pixel;
  }
}

let choice: Choice | undefined;

export function readChoice(): Choice | undefined {
  if (choice) return choice;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "yes" || saved === "no") choice = saved;
  } catch {
    // Storage can be blocked. The visitor is asked again next time.
  }
  return choice;
}

export function saveChoice(next: Choice) {
  choice = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // The choice still holds until the page is closed.
  }
  if (next === "no") window.fbq?.("consent", "revoke");
  window.dispatchEvent(new Event(CHOICE_EVENT));
}

/** Loads the Meta Pixel. Call it only after the visitor has said yes. */
export function startPixel() {
  if (window.fbq) {
    window.fbq("consent", "grant");
    return;
  }
  const pixel = ((...args: unknown[]) => {
    if (pixel.callMethod) pixel.callMethod(...args);
    else pixel.queue.push(args);
  }) as Pixel;
  pixel.queue = [];
  pixel.push = pixel;
  pixel.loaded = true;
  pixel.version = "2.0";
  window.fbq = pixel;
  window._fbq = pixel;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.append(script);
  pixel("init", site.metaPixel);
}

/** Records a page view, a sent quote or a contact click, if allowed. */
export function track(event: "PageView" | "Lead" | "Contact") {
  if (readChoice() === "yes") window.fbq?.("track", event);
}
