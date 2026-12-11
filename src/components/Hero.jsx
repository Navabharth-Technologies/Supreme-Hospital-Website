import { Phone, CalendarCheck, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { Img, Container } from "./ui.jsx";
import { hospital } from "../data/hospital.js";
import { telHref } from "../lib.jsx";

export default function Hero({ onBook }) {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative pt-[68px]">
      <Container className="grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-20">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }}>
          <p className="eyebrow">Dattagalli, Mysuru</p>
          <h1 id="hero-title" className="display mt-5 text-[clamp(2.6rem,10vw,5.6rem)]">
            <span className="block text-[0.34em] font-medium uppercase tracking-[0.12em] text-navy">Supreme Multi Speciality Hospital</span>
            <span className="mt-3 block">Caring <b>lives.</b></span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-[18px] leading-relaxed text-muted">
            Consultants across paediatrics, orthopaedics, gynaecology, urology, surgery and more, with emergency care and a pharmacy that never close.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:max-w-[34rem]">
            <a href={telHref(hospital.emergency.tel)} className="btn-emergency min-h-[56px] flex-col !gap-0.5 px-3 text-center leading-tight">
              <span className="flex items-center gap-2 text-[15px] font-semibold"><Phone size={18} aria-hidden="true" /> Emergency: Call Now</span>
              <span className="text-[13px] font-normal text-white/90">{hospital.emergency.display}</span>
            </a>
            <a href="#appointment" onClick={() => onBook?.({})} className="btn-outline min-h-[56px] px-3 text-center text-[15px]">
              <CalendarCheck size={18} aria-hidden="true" /> Book Appointment
            </a>
          </div>
          <p className="mt-4 flex items-center gap-2 text-[14px] text-muted">
            <Clock size={16} className="text-teal" aria-hidden="true" /> Emergency and pharmacy open 24/7
          </p>
        </motion.div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-lg border border-line shadow-lift">
            <Img
              name="reception-desk"
              eager
              sizes="(min-width:1024px) 560px, 100vw"
              alt="Reception desk with the Supreme logo wall and a wooden ceiling feature"
              className="aspect-[4/3.3] w-full object-cover"
            />
            <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-sm bg-navy px-3 py-1.5 text-[13px] font-semibold tracking-wide text-white">
              <span className="h-2 w-2 rounded-full bg-[#7CE0A0]" aria-hidden="true" /> 24/7
            </span>
          </div>
          <figure className="-mt-8 ml-auto w-[88%] overflow-hidden rounded-md border border-line bg-white p-1.5 shadow-lift sm:w-[78%] lg:-mb-6">
            <Img
              name="building-sign"
              sizes="(min-width:1024px) 440px, 80vw"
              alt="Hospital building front with the Supreme Multi Speciality Hospital signage, Caring lives, and 24/7 pharmacy"
              className="h-auto w-full rounded-[4px]"
            />
          </figure>
        </div>
      </Container>
    </section>
  );
}
