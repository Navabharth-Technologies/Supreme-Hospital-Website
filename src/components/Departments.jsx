import { useState } from "react";
import { Phone, ArrowUpRight, ChevronDown, Stethoscope } from "lucide-react";
import { Container, Img, Reveal, SectionHead } from "./ui.jsx";
import { departments, doctors, hospital } from "../data/hospital.js";
import { telHref } from "../lib.jsx";

function DeptCard({ d, onBook, index }) {
  const docs = doctors.filter((x) => x.dept === d.id);
  const isEmergency = d.featured === "emergency";
  const dark = isEmergency;
  const consultantLine =
    docs.length > 0
      ? `${docs.length} consultant${docs.length > 1 ? "s" : ""} listed`
      : !d.facility && d.featured !== "pharmacy"
        ? "No doctor currently listed"
        : null;

  return (
    <Reveal as="article" delay={Math.min(index * 0.05, 0.2)} className="group flex h-[280px] flex-col overflow-hidden rounded-md border border-line bg-white shadow-card hover-lift">
      {d.img && (
        <div className="relative h-[100px] shrink-0 overflow-hidden">
          <Img name={d.img} alt={d.alt} sizes="(min-width:1024px) 300px, (min-width:640px) 45vw, 100vw" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
          {d.featured && (
            <span className="absolute left-3 top-3 rounded-sm bg-white px-2.5 py-1 text-[12px] font-semibold uppercase tracking-wider text-navy">24/7</span>
          )}
        </div>
      )}
      {!d.img && (
        <div aria-hidden="true" className="flex h-[100px] shrink-0 items-center justify-center bg-teal-mist text-teal-deep">
          <Stethoscope size={32} strokeWidth={1.5} />
        </div>
      )}
      <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-5">
        <h3 className={`font-medium tracking-editorial ${d.featured ? "text-[24px] sm:text-[28px]" : "text-[20px]"} ${dark ? "text-white" : "text-ink"}`}>{d.name}</h3>
        {consultantLine && <p className={`mt-1 text-[13px] ${dark ? "text-white/85" : "text-muted"}`}>{consultantLine}</p>}
        {d.note && <p className={`mt-1.5 text-[13px] leading-snug ${dark ? "text-white/90" : "text-muted"}`}>{d.note}</p>}
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-3">
          {isEmergency ? (
            <a href={telHref(hospital.emergency.tel)} className="btn-emergency !bg-white !text-emergency hover:!bg-paper">
              <Phone size={18} aria-hidden="true" /> Call {hospital.emergency.display}
            </a>
          ) : d.featured === "pharmacy" ? (
            <a href={telHref(hospital.landline.tel)} className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-teal hover:underline">
              <Phone size={16} aria-hidden="true" /> Call {hospital.landline.display}
            </a>
          ) : docs.length > 0 ? (
            <a href="#appointment" onClick={(event) => { event.preventDefault(); onBook({ department: d.id }); }} className="inline-flex min-h-[44px] items-center gap-1 text-[15px] font-medium text-teal hover:underline">
              Book this speciality <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ) : (
            null
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default function Departments({ onBook }) {
  const [all, setAll] = useState(false);
  const shown = departments.filter((department) => all || !department.more || department.img);
  return (
    <section id="departments" aria-labelledby="dept-title" className="py-16 sm:py-24">
      <Container>
        <SectionHead index="02" eyebrow="Departments" id="dept-title" lead="Explore specialist departments, facilities and the consultants currently listed for each specialty.">
          Specialist care, <b>round the clock</b> where it matters most.
        </SectionHead>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((d, index) => <DeptCard key={d.id} d={d} onBook={onBook} index={index} />)}
        </div>
        <div className="mt-8 flex justify-center">
          <button type="button" className="btn-outline" aria-expanded={all} onClick={() => setAll((v) => !v)}>
            {all ? "Show fewer specialities" : "View all specialities"}
            <ChevronDown size={18} className={`transition-transform motion-reduce:transition-none ${all ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
        </div>
      </Container>
    </section>
  );
}
