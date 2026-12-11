import { useMemo, useState } from "react";
import { Search, X, CalendarCheck, Hash } from "lucide-react";
import { Container, Reveal, SectionHead } from "./ui.jsx";
import { doctors, departments } from "../data/hospital.js";
import { initials, withPlaceholders } from "../lib.jsx";

const tints = ["bg-teal-mist", "bg-terra-soft", "bg-[#E8ECF6]", "bg-[#E6F3EA]"];

function DoctorCard({ d, i, onBook }) {
  const deptName = departments.find((x) => x.id === d.dept)?.name;
  const book = () => onBook({ doctorId: d.id });
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-md border border-line bg-white shadow-card focus-within:shadow-lift">
      <div className={`relative flex h-28 items-end justify-between px-5 pb-4 ${tints[i % tints.length]}`}>
        <span aria-hidden="true" className="text-[56px] font-light leading-none tracking-tight text-teal-deep">{initials(d.name)}</span>
        {deptName && <span className="mb-1 rounded-sm bg-white/80 px-2 py-0.5 text-[12px] font-medium text-teal-deep">{deptName}</span>}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[19px] font-medium leading-snug tracking-editorial text-ink">{d.name}</h3>
        <p className="mt-0.5 text-[15px] font-medium text-teal-deep">{d.designation}</p>
        <p className="mt-3 text-[14px] leading-relaxed text-muted">{d.qualifications}</p>
        <p className="mt-2 flex items-center gap-1.5 text-[13px] text-muted">
          <Hash size={15} className="shrink-0 text-teal" aria-hidden="true" />
          <span>KMC: {withPlaceholders(d.kmc)}</span>
        </p>

        {/* Touch devices: details always visible */}
        <div className="mt-4 space-y-1 border-t border-line pt-3 text-[13px] text-muted [@media(hover:hover)]:hidden">
          <p>Experience: {withPlaceholders(d.experience)}</p>
          <p>Visiting days: {withPlaceholders(d.visitingDays)}</p>
        </div>
        <a href="#appointment" onClick={book} className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-teal hover:underline [@media(hover:hover)]:hidden">
          <CalendarCheck size={16} aria-hidden="true" /> Book with {d.name.split(",")[0]}
        </a>
      </div>

      {/* Hover / keyboard-focus slide-up overlay (pointer devices only) */}
      <div className="on-dark pointer-events-none absolute inset-0 hidden translate-y-full flex-col justify-between bg-navy p-5 text-white opacity-0 transition-[transform,opacity] duration-300 ease-out group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none [@media(hover:hover)]:flex">
        <div>
          <p className="text-[19px] font-medium">{d.name}</p>
          <p className="mt-1 text-[14px] text-white/85">{d.designation}</p>
          <dl className="mt-5 space-y-3 text-[14px]">
            <div><dt className="text-[12px] uppercase tracking-wider text-white/75">Qualification</dt><dd className="mt-0.5">{d.qualifications}</dd></div>
            <div><dt className="text-[12px] uppercase tracking-wider text-white/75">Experience</dt><dd className="mt-0.5">{withPlaceholders(d.experience)}</dd></div>
            <div><dt className="text-[12px] uppercase tracking-wider text-white/75">Visiting days</dt><dd className="mt-0.5">{withPlaceholders(d.visitingDays)}</dd></div>
          </dl>
        </div>
        <a href="#appointment" onClick={book} className="btn-light mt-4">
          <CalendarCheck size={18} aria-hidden="true" /> Book appointment
        </a>
      </div>
    </li>
  );
}

export default function Doctors({ onBook }) {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return doctors;
    return doctors.filter((d) =>
      [d.name, d.designation, d.qualifications, d.kmc, departments.find((x) => x.id === d.dept)?.name].join(" ").toLowerCase().includes(t)
    );
  }, [q]);

  return (
    <section id="doctors" aria-labelledby="doc-title" className="border-y border-line bg-white py-16 sm:py-24">
      <Container>
        <SectionHead index="02" eyebrow="Our consultants" id="doc-title" lead="Names, qualifications and KMC registration numbers appear exactly as supplied by the hospital. Experience and visiting days are to be confirmed.">
          Meet the <b>doctors</b> who treat you.
        </SectionHead>

        <div className="mb-8 max-w-xl">
          <label htmlFor="doc-search" className="mb-2 block text-[14px] font-medium text-ink">Search by name, speciality, qualification or KMC number</label>
          <div className="relative">
            <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              id="doc-search" type="search" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder="e.g. paediatric, DNB, Urology"
              className="h-12 w-full rounded-md border border-line bg-paper pl-10 pr-11 text-[16px] text-ink placeholder:text-muted/80 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30"
              autoComplete="off"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="absolute right-1 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center text-muted hover:text-ink">
                <X size={18} />
              </button>
            )}
          </div>
          <p className="mt-2 text-[14px] text-muted" role="status" aria-live="polite">
            Showing {list.length} of {doctors.length} consultants
          </p>
        </div>

        <Reveal>
          {list.length ? (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((d, i) => <DoctorCard key={d.id} d={d} i={i} onBook={onBook} />)}
            </ul>
          ) : (
            <div className="rounded-md border border-dashed border-line p-8 text-center">
              <p className="text-[17px] text-ink">No consultants match “{q}”.</p>
              <button type="button" onClick={() => setQ("")} className="btn-outline mt-4">Show all 15 consultants</button>
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
