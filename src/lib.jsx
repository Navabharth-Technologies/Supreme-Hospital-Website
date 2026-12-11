import images from "./data/images.json";
import { PH } from "./data/hospital.js";

export const telHref = (t) => `tel:${t}`;
export const waHref = (number, text) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export function srcSetFor(name) {
  const m = images[name];
  return m.widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ");
}
export function srcFor(name) {
  const m = images[name];
  return `/images/${name}-${m.widths[Math.min(1, m.widths.length - 1)]}.webp`;
}

/** Splits a string on the PH marker so placeholders render in the highlighted style. */
export function withPlaceholders(text) {
  if (typeof text !== "string" || !text.includes(PH)) return text;
  return text.split(PH).flatMap((part, i, arr) =>
    i < arr.length - 1 ? [part, <span key={i} className="ph">{PH}</span>] : [part]
  );
}

export function initials(name) {
  const first = name.split(",")[0].replace(/^Dr\.?\s+/i, "").trim().split(/\s+/);
  if (first.length === 1) return first[0].slice(0, 2).toUpperCase();
  return (first[0][0] + first[1][0]).toUpperCase();
}
