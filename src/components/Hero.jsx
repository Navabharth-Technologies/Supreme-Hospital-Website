import { useState } from "react";
import { Phone, CalendarCheck, Clock, Stethoscope, Microscope, Siren } from "lucide-react";
import { Container, Img } from "./ui.jsx";
import { hospital } from "../data/hospital.js";
import { telHref } from "../lib.jsx";

const heroImages = [
  { name: "reception-desk", alt: "Reception desk at Supreme Multi Speciality Hospital", label: "Welcome to Supreme Hospital" },
  { name: "consultation-room", alt: "Consultation room with examination couch", label: "Thoughtful consultations" },
  { name: "waiting-area", alt: "Comfortable hospital waiting area", label: "Comfortable spaces for families" },
  { name: "operation-theatre", alt: "Hospital operation theatre", label: "Modern clinical facilities" },
  { name: "patient-room", alt: "Hospital patient room with an adjustable bed", label: "In-patient care" },
  { name: "laboratory", alt: "Hospital laboratory with diagnostic equipment", label: "On-site diagnostic support" },
  { name: "recovery-area", alt: "Hospital recovery area", label: "Care through recovery" },
];

export default function Hero({ onBook }) {
  const [activeImage, setActiveImage] = useState(0);
  const [imageShimmered, setImageShimmered] = useState(false);
  const moveImage = (direction) => {
    setActiveImage((current) => (current + direction + heroImages.length) % heroImages.length);
  };
  const image = heroImages[activeImage];

  return (
    <section id="top" aria-labelledby="hero-title" className="relative min-h-screen pt-[68px]">
      <Container className="grid min-h-[calc(100svh-68px)] items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-12">
        <div>
          <p className="eyebrow">Dattagalli, Mysuru</p>
          <h1 id="hero-title" className="display mt-5 text-[clamp(2.6rem,10vw,5.6rem)]">
            <span className="block text-[0.34em] font-semibold uppercase tracking-[0.12em] text-teal">Supreme</span>
            <span className="mt-1 block text-[0.24em] font-medium uppercase tracking-[0.09em] text-navy">Multi Speciality Hospital</span>
            <span className="mt-4 block">Caring <b>lives.</b></span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-[18px] leading-relaxed text-muted">
            Supreme Multi Speciality Hospital brings general medicine and specialist care together with
            24-hour emergency support, modern diagnostics and pharmacy services under one roof.
          </p>

          <div className="mt-6 grid max-w-[34rem] gap-2 sm:grid-cols-3">
            <div className="flex items-center gap-2 border-l-2 border-teal pl-3">
              <Stethoscope size={17} className="shrink-0 text-teal" aria-hidden="true" />
              <span className="text-[13px] font-medium text-ink">Specialist consultations</span>
            </div>
            <div className="flex items-center gap-2 border-l-2 border-teal pl-3">
              <Microscope size={17} className="shrink-0 text-teal" aria-hidden="true" />
              <span className="text-[13px] font-medium text-ink">Laboratory diagnostics</span>
            </div>
            <div className="flex items-center gap-2 border-l-2 border-emergency pl-3">
              <Siren size={17} className="shrink-0 text-emergency" aria-hidden="true" />
              <span className="text-[13px] font-medium text-ink">Emergency care 24/7</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:max-w-[34rem]">
            <a href={telHref(hospital.emergency.tel)} className="btn-emergency min-h-[56px] flex-col !gap-0.5 px-3 text-center leading-tight">
              <span className="flex items-center gap-2 text-[15px] font-semibold"><Phone size={18} aria-hidden="true" /> Emergency: Call Now</span>
              <span className="text-[13px] font-normal text-white/90">{hospital.emergency.display}</span>
            </a>
            <a href="#appointment" onClick={(event) => { event.preventDefault(); onBook?.({}); }} className="btn-outline min-h-[56px] px-3 text-center text-[15px]">
              <CalendarCheck size={18} aria-hidden="true" /> Book Appointment
            </a>
          </div>
          <p className="mt-4 flex items-center gap-2 text-[14px] text-muted">
            <Clock size={16} className="text-teal" aria-hidden="true" /> Emergency and pharmacy open 24/7
          </p>
        </div>

        <div className="relative w-full">
          <div
            className="hero-image-card group relative aspect-[16/10] overflow-hidden rounded-lg border border-line bg-paper shadow-lift lg:aspect-auto lg:h-[min(68svh,720px)]"
            data-shimmered={imageShimmered ? "true" : undefined}
            onPointerEnter={() => setImageShimmered(true)}
          >
            <div key={image.name} className="absolute inset-0">
              <Img
                name={image.name}
                eager={activeImage === 0}
                sizes="(min-width:1024px) 50vw, 100vw"
                alt={image.alt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] group-focus-within:scale-[1.03] motion-reduce:transition-none"
              />
            </div>
            <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 via-navy/40 to-transparent px-4 pb-4 pt-12 text-[14px] font-medium text-white sm:px-5 sm:text-[15px]" aria-live="polite">
              {image.label}
            </p>
            <button type="button" onClick={() => moveImage(-1)} aria-label="Previous hospital photo" className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-navy/75 text-2xl leading-none text-white shadow-card transition-transform duration-200 hover:scale-105 hover:bg-navy active:scale-95 motion-reduce:transition-none">
              <span aria-hidden="true">&lsaquo;</span>
            </button>
            <button type="button" onClick={() => moveImage(1)} aria-label="Next hospital photo" className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-navy/75 text-2xl leading-none text-white shadow-card transition-transform duration-200 hover:scale-105 hover:bg-navy active:scale-95 motion-reduce:transition-none">
              <span aria-hidden="true">&rsaquo;</span>
            </button>
            <div className="absolute right-3 top-3 rounded-sm bg-navy/80 px-2.5 py-1 text-[12px] font-medium text-white" aria-label={`Photo ${activeImage + 1} of ${heroImages.length}`}>
              {activeImage + 1} / {heroImages.length}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
