import { useState } from "react";
import { Phone, ArrowUpRight, ChevronDown } from "lucide-react";
import { Container, Img, Reveal, SectionHead } from "./ui.jsx";
import { departments, doctors, hospital } from "../data/hospital.js";
import { telHref, withPlaceholders } from "../lib.jsx";

function DeptCard({ d, onBook }) {
  const docs = doctors.filter((x) => x.dept === d.id);
  const isEmergency = d.featured === "emergency";
  const dark = isEmergency;
  const consultantLine =
    docs.length > 0 ? `${docs.length} consultant${docs.length > 1 ? "s" : ""} listed` : d.featured === "pharmacy" || d.facility ? null : null;

  return (
    <article className={`${d.span} group flex flex-col overflow-hidden rounded-md border ${dark ? "on-dark border-navy bg-navy text-white" : "border-line bg-white"} shadow-card hover-lift`}>
      {d.img && (
        <div className={`relative overflow-hidden ${isEmergency ? "lg:flex-1" : ""}`}>
          <Img name={d.img} alt={d.alt} sizes={isEmergency ? "(min-width:1024px) 680px, 100vw" : "(min-width:1024px) 400px, 100vw"} className={`w-full object-cover ${isEmergency ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[260px]" : "aspect-[16/9]"}`} />
          {d.featured && (
            <span className="absolute left-3 top-3 rounded-sm bg-white px-2.5 py-1 text-[12px] font-semibold uppercase tracking-wider text-navy">24/7</span>
          )}
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className={`font-medium tracking-editorial ${d.featured ? "text-[28px] sm:text-[32px]" : "text-[22px]"} ${dark ? "text-white" : "text-ink"}`}>{d.name}</h3>
        {consultantLine && <p className={`mt-1 text-[14px] ${dark ? "text-white/85" : "text-muted"}`}>{consultantLine}</p>}
        {d.note && <p className={`mt-2 text-[15px] leading-relaxed ${dark ? "text-white/90" : "text-muted"}`}>{withPlaceholders(d.note)}</p>}
        {docs.length > 0 && !d.featured && (
          <ul className="mt-3 space-y-0.5 text-[14px] text-ink/85">
            {docs.map((x) => <li key={x.id}>{x.name}</li>)}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5">
          {isEmergency ? (
            <a href={telHref(hospital.emergency.tel)} className="btn-emergency !bg-white !text-emergency hover:!bg-paper">
              <Phone size={18} aria-hidden="true" /> Call {hospital.emergency.display}
            </a>
          ) : d.featured === "pharmacy" ? (
            <a href={telHref(hospital.landline.tel)} className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-teal hover:underline">
              <Phone size={16} aria-hidden="true" /> Call {hospital.landline.display}
            </a>
          ) : (
            <a href="#appointment" onClick={() => onBook({ department: d.id })} className="inline-flex min-h-[44px] items-center gap-1 text-[15px] font-medium text-teal hover:underline">
              Book this speciality <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Departments({ onBook }) {
  const [all, setAll] = useState(false);
  const shown = departments.filter((d) => all || !d.more);
  return (
    <section id="departments" aria-labelledby="dept-title" className="py-16 sm:py-24">
      <Container>
        <SectionHead index="01" eyebrow="Departments" id="dept-title" lead="Specialities are listed from our supplied consultant roster. Facilities shown are those in our own photographs.">
          Specialist care, <b>round the clock</b> where it matters most.
        </SectionHead>
        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {shown.map((d) => <DeptCard key={d.id} d={d} onBook={onBook} />)}
          </div>
        </Reveal>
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
