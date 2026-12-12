import images from "./data/images.json";
export const telHref = (t) => `tel:${t}`;
export const waHref = (number, text) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export function srcSetFor(name) {
  const m = images[name];
  const base = import.meta.env.BASE_URL;
  return m.widths.map((w) => `${base}images/${name}-${w}.webp ${w}w`).join(", ");
}
export function srcFor(name) {
  const m = images[name];
  const base = import.meta.env.BASE_URL;
  return `${base}images/${name}-${m.widths[Math.min(1, m.widths.length - 1)]}.webp`;
}

export function initials(name) {
  const first = name.split(",")[0].replace(/^Dr\.?\s+/i, "").trim().split(/\s+/);
  if (first.length === 1) return first[0].slice(0, 2).toUpperCase();
  return (first[0][0] + first[1][0]).toUpperCase();
}
