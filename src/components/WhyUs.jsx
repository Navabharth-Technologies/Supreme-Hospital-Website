import { useEffect, useRef, useState } from "react";
import { Container, Img, Reveal, SectionHead } from "./ui.jsx";
import { stats, gallery } from "../data/hospital.js";

function useCountUp(target) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el || target == null) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) { setN(target); return; }
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), dur = 900;
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [target]);
  return [ref, n];
}

function Stat({ s }) {
  const [ref, n] = useCountUp(s.value);
  return (
    <div ref={ref} className="border-t border-line pt-5">
      <p className="text-[clamp(2.6rem,8vw,4rem)] font-light leading-none tracking-editorial text-teal tabular-nums">
        {s.value != null ? n : <span className="ph !text-[18px] font-medium">[PLACEHOLDER]</span>}
      </p>
      <p className="mt-3 text-[15px] font-medium text-ink">{s.label}</p>
      {s.note && <p className="mt-1 text-[13px] text-muted">{s.note}</p>}
    </div>
  );
}

export default function WhyUs() {
  return (
    <section id="why-us" aria-labelledby="why-title" className="py-16 sm:py-24">
      <Container>
        <SectionHead index="03" eyebrow="Why choose us" id="why-title" lead="We only publish numbers the hospital has verified. Figures still being confirmed are marked.">
          A hospital you can <b>see</b> before you visit.
        </SectionHead>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {stats.map((s) => <Stat key={s.label} s={s} />)}
        </dl>
        <p className="mt-6 text-[15px] text-muted">Emergency care and pharmacy: open 24/7.</p>

        <Reveal className="mt-12">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:grid-rows-2">
            {gallery.map((g) => (
              <li key={g.img} className={`overflow-hidden rounded-md border border-line ${g.cls} ${g.cls ? "sm:col-span-2 sm:row-span-2" : ""}`}>
                <Img name={g.img} alt={g.alt} sizes={g.cls ? "(min-width:640px) 600px, 100vw" : "(min-width:640px) 300px, 50vw"} className="h-full w-full object-cover" />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
