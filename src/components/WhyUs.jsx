import { useEffect, useRef, useState } from "react";
import { Activity, HeartPulse, Stethoscope, Users } from "lucide-react";
import { Container, Img, Reveal, SectionHead } from "./ui.jsx";
import { stats } from "../data/hospital.js";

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
      <p className="text-[clamp(2rem,6vw,3rem)] font-light leading-none tracking-editorial text-teal tabular-nums">
        {n}
      </p>
      <p className="mt-2 text-[15px] font-medium text-ink">{s.label}</p>
      {s.note && <p className="mt-1 text-[13px] text-muted">{s.note}</p>}
    </div>
  );
}

export default function WhyUs() {
  return (
    <section id="about-us" aria-labelledby="why-title" className="py-6 sm:py-8 lg:min-h-[calc(100svh-68px)] lg:py-4">
      <Container>
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-8">
          <div>
            <SectionHead index="01" eyebrow="About us" id="why-title" className="!mb-4 md:!mb-4" lead="A general multi-speciality hospital serving families in Dattagalli and Mysuru with coordinated medical care, accessible facilities and experienced consultants.">
              Complete care, <b>close to home.</b>
            </SectionHead>
            <p className="text-[19px] leading-8 text-ink">
              Supreme Multi Speciality Hospital supports patients at every stage of care—from routine
              consultations and preventive screenings to surgery, emergency treatment and recovery.
            </p>
            <p className="mt-3 leading-7 text-muted">
              Our teams coordinate across departments so patients and families can discuss concerns,
              complete investigations and continue treatment with clear guidance. We provide a
              compassionate environment, supported by modern clinical facilities and 24-hour services.
            </p>
            <div className="mt-4">
              <a href="#departments" className="btn-outline">
                Explore our departments <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <a
              href="#gallery"
              aria-label="View the hospital photo gallery"
              className="group relative block h-44 overflow-hidden rounded-md border border-line bg-navy shadow-card focus-visible:outline-offset-4 sm:h-52 lg:h-64"
            >
              <div aria-hidden="true" className="absolute inset-0 grid grid-cols-3 grid-rows-1 gap-1 p-1">
                <div className="overflow-hidden rounded-sm">
                  <Img name="reception-desk" alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="overflow-hidden rounded-sm">
                  <Img name="operation-theatre" alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="overflow-hidden rounded-sm">
                  <Img name="waiting-area" alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
              </div>
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center bg-navy/60 text-[16px] font-semibold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
              >
                View more images in gallery
              </span>
            </a>

            <div className="grid gap-2 sm:grid-cols-2">
              {[
                { icon: Stethoscope, title: "Specialist-led care", text: "Consultations across medicine, surgery, orthopaedics, gynaecology, paediatrics and urology." },
                { icon: Activity, title: "Diagnostics in one place", text: "Laboratory investigations and imaging support to help consultants make informed decisions." },
                { icon: HeartPulse, title: "Support through recovery", text: "In-patient beds, monitored observation areas and coordinated post-treatment follow-up." },
                { icon: Users, title: "Care for every family", text: "Facilities and clinical services for adults, senior citizens, women and children." },
              ].map(({ icon: Icon, title, text }) => (
                <article key={title} className="rounded-md border border-line bg-white p-3 shadow-card">
                  <Icon size={20} className="text-teal" aria-hidden="true" />
                  <h3 className="mt-1 text-[15px] font-semibold text-navy">{title}</h3>
                  <p className="mt-1 text-[13px] leading-5 text-muted">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-4">
          {stats.map((s, i) => <Reveal key={s.label} delay={i * 0.06}><Stat s={s} /></Reveal>)}
        </dl>
      </Container>
    </section>
  );
}
