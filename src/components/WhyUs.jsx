import { useEffect, useRef, useState } from "react";
import { Activity, HeartPulse, Stethoscope, Users } from "lucide-react";
import { Container, Reveal, SectionHead } from "./ui.jsx";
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
      <p className="text-[clamp(2.6rem,8vw,4rem)] font-light leading-none tracking-editorial text-teal tabular-nums">
        {n}
      </p>
      <p className="mt-3 text-[15px] font-medium text-ink">{s.label}</p>
      {s.note && <p className="mt-1 text-[13px] text-muted">{s.note}</p>}
    </div>
  );
}

export default function WhyUs() {
  return (
    <section id="about-us" aria-labelledby="why-title" className="py-16 sm:py-24">
      <Container>
        <SectionHead index="01" eyebrow="About us" id="why-title" lead="A general multi-speciality hospital serving families in Dattagalli and Mysuru with coordinated medical care, accessible facilities and experienced consultants.">
          Complete care, <b>close to home.</b>
        </SectionHead>

        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-[19px] leading-8 text-ink">
              Supreme Multi Speciality Hospital supports patients at every stage of care—from routine
              consultations and preventive screenings to surgery, emergency treatment and recovery.
            </p>
            <p className="mt-5 leading-7 text-muted">
              Our teams coordinate across departments so patients and families can discuss concerns,
              complete investigations and continue treatment with clear guidance. We provide a
              compassionate environment, supported by modern clinical facilities and 24-hour services.
            </p>
            <a href="#departments" className="btn-outline mt-7">
              Explore our departments
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Stethoscope, title: "Specialist-led care", text: "Consultations across medicine, surgery, orthopaedics, gynaecology, paediatrics and urology." },
              { icon: Activity, title: "Diagnostics in one place", text: "Laboratory investigations and imaging support to help consultants make informed decisions." },
              { icon: HeartPulse, title: "Support through recovery", text: "In-patient beds, monitored observation areas and coordinated post-treatment follow-up." },
              { icon: Users, title: "Care for every family", text: "Facilities and clinical services for adults, senior citizens, women and children." },
            ].map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-md border border-line bg-white p-5 shadow-card">
                <Icon size={24} className="text-teal" aria-hidden="true" />
                <h3 className="mt-4 text-[17px] font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-[14px] leading-6 text-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {stats.map((s, i) => <Reveal key={s.label} delay={i * 0.06}><Stat s={s} /></Reveal>)}
        </dl>
        <p className="mt-6 text-[15px] text-muted">Emergency care and pharmacy: open 24/7.</p>
      </Container>
    </section>
  );
}
