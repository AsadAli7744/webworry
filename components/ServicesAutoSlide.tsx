"use client";

import { useEffect } from "react";

/**
 * Phones only (≤768px): gently auto-advances the Services carousel.
 * Pauses while the visitor touches/drags it, resumes a few seconds later,
 * stops when off-screen or when the user prefers reduced motion.
 */
export function ServicesAutoSlide() {
  useEffect(() => {
    const track = document.querySelector<HTMLElement>("#services .bento");
    if (!track) return;
    const mq = window.matchMedia("(max-width: 768px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let resumeAt = 0;
    let timer: number | undefined;

    const pause = () => { resumeAt = Date.now() + 6000; };
    const step = () => {
      if (!mq.matches || reduce.matches || !visible || Date.now() < resumeAt) return;
      const cards = Array.from(track.children) as HTMLElement[];
      if (cards.length < 2) return;
      const tr = track.getBoundingClientRect();
      const mid = tr.left + tr.width / 2;
      let cur = 0, best = Infinity;
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const dist = Math.abs(r.left + r.width / 2 - mid);
        if (dist < best) { best = dist; cur = i; }
      });
      const next = cards[(cur + 1) % cards.length];
      const nr = next.getBoundingClientRect();
      track.scrollBy({ left: nr.left + nr.width / 2 - mid, behavior: "smooth" });
    };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(track);
    const events = ["touchstart", "pointerdown", "wheel", "keydown", "focusin"] as const;
    events.forEach((ev) => track.addEventListener(ev, pause, { passive: true }));
    track.addEventListener("touchend", pause, { passive: true });
    timer = window.setInterval(step, 3200);

    return () => {
      io.disconnect();
      window.clearInterval(timer);
      events.forEach((ev) => track.removeEventListener(ev, pause));
      track.removeEventListener("touchend", pause);
    };
  }, []);

  return null;
}
