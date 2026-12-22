"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

export type ShowcaseItem = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  icon: IconName;
  accent: string;
  accent2: string;
  chips: string[];
  desktop: ReactNode;
  phone: ReactNode;
};

/**
 * Live theme showcase: pick an industry and the website (desktop + phone) swaps in.
 * It auto-plays through every theme (the progress indicator IS the timer), pauses on mouse hover / keyboard focus,
 * and any tap or click takes over. On phones it becomes a phone-first stage with an icon dock (see brand.css).
 */
export default function ThemeShowcase({ items }: { items: ShowcaseItem[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = () => setActive((i) => (i + 1) % items.length);
  const prev = () => setActive((i) => (i - 1 + items.length) % items.length);
  const listRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  // Desktop list can scroll sideways on tablets: keep the active tab in view.
  useEffect(() => {
    const list = listRef.current;
    const el = list?.children[active] as HTMLElement | undefined;
    if (!list || !el || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: el.offsetLeft - (list.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <div
      className={`ts${paused ? " is-paused" : ""}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      onFocus={(e) => (e.target as HTMLElement).matches?.(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* desktop / tablet: vertical list */}
      <div ref={listRef} className="ts-list" role="tablist" aria-label="Website themes by industry">
        {items.map((it, i) => (
          <button key={it.slug} type="button" role="tab" aria-selected={i === active} className={`ts-tab${i === active ? " is-active" : ""}`} onClick={() => setActive(i)}>
            <span className="ts-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="ts-meta">
              <b>{it.category}</b>
              <small>{it.tagline}</small>
            </span>
            {i === active && <i key={active} className="ts-bar" onAnimationEnd={next} aria-hidden="true" />}
          </button>
        ))}
      </div>

      {/* phones: icon dock with a circular timer around the active industry */}
      <div className="ts-dock" role="tablist" aria-label="Website themes by industry">
        {items.map((it, i) => (
          <button
            key={it.slug}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={it.category}
            className={`ts-dk${i === active ? " is-active" : ""}`}
            style={{ "--a1": it.accent2, "--a2": it.accent } as CSSProperties}
            onClick={() => setActive(i)}
          >
            <Icon name={it.icon} size={20} />
            {i === active && (
              <svg key={active} className="ts-ring" viewBox="0 0 48 48" aria-hidden="true">
                <circle className="ts-ring-bg" cx="24" cy="24" r="22" />
                <circle className="ts-ring-c" cx="24" cy="24" r="22" pathLength={1} onAnimationEnd={next} />
              </svg>
            )}
          </button>
        ))}
      </div>

      <div
        className="ts-stage"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 45) (dx < 0 ? next : prev)();
        }}
      >
        {items.map((it, i) => (
          <div
            key={it.slug}
            className={`ts-slide${i === active ? " is-active" : ""}`}
            data-pos={i === active ? "on" : i < active ? "before" : "after"}
            style={{ "--g1": it.accent2, "--g2": it.accent } as CSSProperties}
            aria-hidden={i !== active}
            role="tabpanel"
          >
            <i className="ts-glow" aria-hidden="true" />
            <div className="ts-device">
              <div className="ts-desktop">{it.desktop}</div>
              <div className="ts-phone">{it.phone}</div>
              <ul className="ts-chips" aria-hidden="true">
                {it.chips.map((c, k) => (
                  <li key={c} className={`ts-chip tc${k + 1}`}>
                    <Icon name="check" size={13} /> {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="ts-cap">
              <b>{it.category}</b>
              <small>{it.tagline}</small>
            </div>
            <Link className="ts-open" href={`/designs/${it.slug}`} tabIndex={i === active ? 0 : -1}>
              Open {it.name} full preview &rarr;
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
