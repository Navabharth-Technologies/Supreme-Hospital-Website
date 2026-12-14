import { useMemo, useState } from "react";
import { Search, X, CalendarCheck, Stethoscope } from "lucide-react";
import { Container, Reveal, SectionHead } from "./ui.jsx";
import { doctors, doctorDepartments } from "../data/hospital.js";
import { initials } from "../lib.jsx";

const tints = ["bg-teal-mist", "bg-terra-soft", "bg-[#E8ECF6]", "bg-[#E6F3EA]"];

function DoctorCard({ doctor, departmentName, index, onBook, onOpen }) {
  const book = (event) => {
    event.preventDefault();
    event.stopPropagation();
    onBook({ doctorId: doctor.id });
  };
  return (
    <Reveal
      as="li"
      delay={Math.min(index * 0.025, 0.2)}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-md border border-line bg-white shadow-card hover-lift shimmer-hover focus-within:shadow-lift"
      role="button"
      tabIndex={0}
      onClick={() => onOpen(doctor)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(doctor);
        }
      }}
      aria-label={`View ${doctor.name}, ${departmentName}`}
    >
      <div className={`relative flex h-24 items-end px-5 pb-4 ${tints[index % tints.length]}`}>
        <span aria-hidden="true" className="text-[52px] font-light leading-none tracking-tight text-teal-deep">{initials(doctor.name)}</span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[19px] font-medium leading-snug tracking-editorial text-ink">{doctor.name}</h3>
        <p className="mt-1 text-[14px] text-muted">{departmentName}</p>
        {doctor.qualifications && <p className="mt-2 text-[14px] text-muted">{doctor.qualifications}</p>}
        <a href="#appointment" onClick={book} className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-teal hover:underline">
          <CalendarCheck size={16} aria-hidden="true" /> Book appointment
        </a>
      </div>
    </Reveal>
  );
}

export default function Doctors({ onBook }) {
  const [q, setQ] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [selected, setSelected] = useState(null);
  const groups = useMemo(() => {
    const t = q.trim().toLowerCase();
    return doctorDepartments
      .filter((department) => !departmentFilter || department.id === departmentFilter)
      .map((department) => {
        const departmentMatches = department.name.toLowerCase().includes(t);
        const departmentDoctors = doctors.filter((doctor) =>
          doctor.dept === department.id && (
            !t
            || departmentMatches
            || doctor.name.toLowerCase().includes(t)
            || doctor.qualifications?.toLowerCase().includes(t)
          )
        );
        return { ...department, doctors: departmentDoctors };
      })
      .filter((department) => !t || department.doctors.length > 0 || department.name.toLowerCase().includes(t));
  }, [q, departmentFilter]);
  const matchingCount = groups.reduce((count, group) => count + group.doctors.length, 0);

  return (
    <section id="doctors" aria-labelledby="doc-title" className="border-y border-line bg-white py-16 sm:py-24">
      <Container>
        <SectionHead index="03" eyebrow="Our consultants" id="doc-title" lead="Browse the doctor list by department. Contact the hospital to confirm current availability.">
          Doctors by <b>department.</b>
        </SectionHead>

        <div className="mb-8 grid max-w-3xl gap-4 sm:grid-cols-[1fr_0.8fr]">
          <div>
            <label htmlFor="doc-search" className="mb-2 block text-[14px] font-medium text-ink">Search by doctor, department, or qualification</label>
            <div className="relative">
              <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                id="doc-search" type="search" value={q} onChange={(e) => setQ(e.target.value)}
                placeholder="e.g. Dr. Vijaya, Neurology, MBBS"
                className="h-12 w-full rounded-md border border-line bg-paper pl-10 pr-11 text-[16px] text-ink placeholder:text-muted/80 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30"
                autoComplete="off"
              />
              {q && (
                <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="absolute right-1 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center text-muted hover:text-ink">
                  <X size={18} />
                </button>
              )}
            </div>
          </div>
          <div>
            <label htmlFor="doctor-department-filter" className="mb-2 block text-[14px] font-medium text-ink">Filter by department</label>
            <select
              id="doctor-department-filter"
              value={departmentFilter}
              onChange={(event) => setDepartmentFilter(event.target.value)}
              className="h-12 w-full rounded-md border border-line bg-paper px-3.5 text-[16px] text-ink focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30"
            >
              <option value="">All departments</option>
              {doctorDepartments.map((department) => (
                <option key={department.id} value={department.id}>{department.name}</option>
              ))}
            </select>
          </div>
          <p className="mt-2 text-[14px] text-muted sm:col-span-2" role="status" aria-live="polite">
            Showing {matchingCount} of {doctors.length} doctors
          </p>
        </div>

        {groups.length ? (
          <div className="space-y-10">
            {groups.map((department) => (
              <section key={department.id} aria-labelledby={`doctor-department-${department.id}`}>
                <h3 id={`doctor-department-${department.id}`} className="mb-4 border-b border-line pb-2 text-[21px] font-medium tracking-editorial text-navy">
                  {department.name}
                </h3>
                {department.doctors.length ? (
                  <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {department.doctors.map((doctor, index) => (
                      <DoctorCard
                        key={doctor.id}
                        doctor={doctor}
                        departmentName={department.name}
                        index={index}
                        onBook={onBook}
                        onOpen={setSelected}
                      />
                    ))}
                  </ul>
                ) : (
                  <p className="rounded-md border border-dashed border-line px-4 py-3 text-[14px] text-muted">
                    No doctor currently listed.
                  </p>
                )}
              </section>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="rounded-md border border-dashed border-line p-8 text-center">
              <p className="text-[17px] text-ink">No doctors or departments match “{q}”.</p>
              <button type="button" onClick={() => setQ("")} className="btn-outline mt-4">Show all {doctors.length} doctors</button>
            </div>
          </Reveal>
        )}
      </Container>
      {selected && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-deep/70 p-4" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && setSelected(null)}>
          <section role="dialog" aria-modal="true" aria-labelledby="doctor-profile-title" className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg bg-white shadow-lift">
            <button type="button" onClick={() => setSelected(null)} className="absolute right-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink hover:text-teal" aria-label="Close doctor profile">
              <X size={20} />
            </button>
            <div className="grid md:grid-cols-[180px_1fr]">
              <div className="flex min-h-[180px] items-center justify-center bg-teal-mist">
                <span aria-hidden="true" className="text-[72px] font-light tracking-tight text-teal-deep">{initials(selected.name)}</span>
              </div>
              <div className="p-6 sm:p-8">
                <p className="eyebrow">Department doctor</p>
                <h2 id="doctor-profile-title" className="mt-4 text-[30px] font-medium leading-tight tracking-editorial text-ink">{selected.name}</h2>
                <p className="mt-3 flex items-center gap-2 text-[16px] text-muted">
                  <Stethoscope size={18} className="shrink-0 text-teal" aria-hidden="true" />
                  {doctorDepartments.find((department) => department.id === selected.dept)?.name}
                </p>
                {selected.qualifications && <p className="mt-3 text-[15px] text-muted">{selected.qualifications}</p>}
                <a href="#appointment" onClick={(event) => { event.preventDefault(); onBook({ doctorId: selected.id }); setSelected(null); }} className="btn-primary mt-6 w-full">
                  <CalendarCheck size={18} aria-hidden="true" /> Book Appointment
                </a>
              </div>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
