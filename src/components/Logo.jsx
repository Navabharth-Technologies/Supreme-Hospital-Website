/* Re-drawn SVG approximation of the sun-and-S emblem from the signage photo.
   PLACEHOLDER: replace with the official vector logo when available. */
export function Mark({ size = 44 }) {
  const rays = Array.from({ length: 16 }, (_, i) => {
    const a = (i * 22.5 * Math.PI) / 180;
    const x1 = 24 + 15 * Math.cos(a), y1 = 24 + 15 * Math.sin(a);
    const x2 = 24 + 22 * Math.cos(a), y2 = 24 + 22 * Math.sin(a);
    return <line key={i} x1={x1.toFixed(1)} y1={y1.toFixed(1)} x2={x2.toFixed(1)} y2={y2.toFixed(1)} stroke={i % 2 ? "#2F9B4E" : "#007F73"} strokeWidth="2.6" strokeLinecap="round" />;
  });
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {rays}
      <path d="M31 18.5c-2-3-9.5-3.4-11 .6-1.5 4 4 5.2 7 6.2 3.6 1.2 6 3 4.5 6.4-1.8 4-9.8 3.6-12.2-.2" fill="none" stroke="#007F73" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ onDark = false, compact = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <Mark size={compact ? 38 : 44} />
      <span className="leading-none">
        <span className={`block text-[22px] font-semibold uppercase tracking-[0.14em] ${onDark ? "text-white" : "text-teal"}`}>Supreme</span>
        <span className={`mt-1 block text-[11px] font-medium tracking-[0.06em] ${onDark ? "text-white/85" : "text-navy"}`}>
          Multi Speciality Hospital
        </span>
      </span>
    </span>
  );
}
