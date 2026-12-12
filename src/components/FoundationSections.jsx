import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, BedDouble, Building2, Check, ChevronLeft,
  ChevronRight, Clock3, FlaskConical, HeartPulse, MapPin, Microscope,
  Pill, ScanLine, X,
} from "lucide-react";
import { Container, Img, Reveal, SectionHead } from "./ui.jsx";
import { gallery, hospital } from "../data/hospital.js";

const facilityItems = [
  { id: "emergency", title: "Emergency care", category: "Care", image: "emergency-ward", alt: "Hospital emergency and observation area", icon: HeartPulse, detail: "Emergency care is listed as available 24 hours a day, 7 days a week.", tag: "24/7 availability listed" },
  { id: "pharmacy", title: "Hospital pharmacy", category: "Support", image: "pharmacy", alt: "Hospital pharmacy counter and medicine shelves", icon: Pill, detail: "The hospital pharmacy is listed as open 24 hours a day, 7 days a week.", tag: "Open 24/7" },
  { id: "laboratory", title: "Laboratory", category: "Diagnostics", image: "laboratory", alt: "Equipment in the hospital laboratory", icon: Microscope, detail: "A hospital laboratory is represented in the supplied facility information and photographs. Test menu and operating hours have not been confirmed.", tag: "Facility shown" },
  { id: "theatre", title: "Operation theatre", category: "Care", image: "operation-theatre", alt: "Hospital operation theatre", icon: ScanLine, detail: "An operation theatre is represented in the supplied hospital photographs. Equipment specifications and procedures are not listed here.", tag: "Facility shown" },
  { id: "recovery", title: "Recovery area", category: "Care", image: "recovery-area", alt: "Hospital recovery area", icon: HeartPulse, detail: "A recovery area is represented in the supplied hospital photographs. Capacity and monitoring specifications are not published here.", tag: "Facility shown" },
  { id: "patient-rooms", title: "Patient rooms", category: "Patient spaces", image: "patient-room", alt: "Hospital patient room", icon: BedDouble, detail: "Patient-room photographs are included in the supplied project assets. Room categories, amenities and tariffs have not been confirmed.", tag: "Patient space shown" },
  { id: "consultation", title: "Consultation rooms", category: "Patient spaces", image: "consultation-room", alt: "Hospital consultation room", icon: Building2, detail: "A consultation room is represented in the supplied hospital photographs. Please contact the hospital for consultant schedules.", tag: "Patient space shown" },
  { id: "waiting", title: "Waiting area", category: "Patient spaces", image: "waiting-area", alt: "Hospital waiting area", icon: Clock3, detail: "A waiting area is represented in the supplied hospital photographs.", tag: "Patient space shown" },
];

const facilityFilters = ["All", "Care", "Diagnostics", "Support", "Patient spaces"];

export function AboutPreview() {
  return (
    <section id="about" className="section-shell overflow-hidden bg-white" aria-labelledby="about-title">
      <Container className="grid items-center gap-10 lg:grid-cols-[1.02fr_.98fr] lg:gap-16">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-[1.8rem] bg-blue-pale shadow-lift">
            <Img name="reception-desk" alt="Reception desk at Supreme Multi Speciality Hospital" sizes="(min-width:1024px) 560px, 100vw" className="aspect-[5/4] w-full object-cover" />
          </div>
          <div className="absolute -bottom-5 right-4 max-w-[230px] rounded-2xl border border-white/80 bg-white p-4 shadow-floating sm:right-7">
            <p className="text-[11px] font-bold uppercase tracking-[.15em] text-blue">Our location</p>
            <p className="mt-1 text-sm font-semibold leading-6 text-navy">Dattagalli, Ring Road, Mysuru</p>
            <a href={hospital.mapsLink} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-blue hover:underline">Get directions <ArrowUpRight size={14}/></a>
          </div>
          <div className="pointer-events-none absolute -left-5 -top-5 -z-0 h-28 w-28 rounded-full border-[16px] border-blue-pale/80" />
        </Reveal>
        <div className="pt-2 lg:pt-0">
          <SectionHead index="02" eyebrow="About the hospital" id="about-title" lead="A clear introduction to the hospital, its listed consultant specialities and the facilities shown in the supplied information.">
            Care with a <b>human touch.</b>
          </SectionHead>
          <p className="-mt-7 text-[15px] leading-8 text-muted">{hospital.name} is located in Dattagalli, Mysuru. The hospital information provided for this website includes consultant listings across multiple specialities, emergency care and pharmacy availability, along with photographs of selected clinical and patient areas.</p>
          <p className="mt-4 text-[15px] leading-8 text-muted">This website is designed to help visitors explore the available information and contact the hospital. Details such as department schedules, service specifications and package pricing will be published when confirmed by the hospital.</p>
          <div className="mt-7 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-line bg-paper p-4"><p className="text-2xl font-bold text-blue">15</p><p className="mt-1 text-xs leading-5 text-muted">Consultant profiles listed on this website</p></div>
            <div className="rounded-2xl border border-line bg-paper p-4"><p className="text-2xl font-bold text-blue">24/7</p><p className="mt-1 text-xs leading-5 text-muted">Emergency care and pharmacy availability listed</p></div>
          </div>
          <a href="#contact" className="btn-primary mt-7">Contact the hospital <ArrowRight size={17}/></a>
        </div>
      </Container>
    </section>
  );
}

export function FacilitiesPreview() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const visible = filter === "All" ? facilityItems : facilityItems.filter((item) => item.category === filter);

  return (
    <section id="facilities" className="section-shell bg-paper" aria-labelledby="facilities-title">
      <Container>
        <SectionHead index="03" eyebrow="Facilities & infrastructure" id="facilities-title" lead="Explore the facilities and patient areas represented in the hospital information and photographs supplied for this website. Availability of individual services should be confirmed with the hospital.">
          Spaces designed around <b>patient care.</b>
        </SectionHead>
        <div className="mb-7 flex flex-wrap gap-2" role="group" aria-label="Filter hospital facilities">
          {facilityFilters.map((item) => <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={`min-h-10 rounded-full px-4 text-sm font-semibold transition ${filter === item ? "bg-blue text-white shadow-card" : "border border-line bg-white text-muted hover:border-blue/40 hover:text-blue"}`}>{item}</button>)}
        </div>
        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((item, index) => {
              const Icon = item.icon;
              return <motion.button key={item.id} type="button" layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: .22, delay: index * .025 }} onClick={() => setSelected(item)} className="brand-card group overflow-hidden rounded-2xl border border-line bg-white text-left shadow-card focus-visible:outline-offset-4">
                <div className="relative overflow-hidden bg-blue-pale"><Img name={item.image} alt={item.alt} sizes="(min-width:1024px) 280px, (min-width:640px) 45vw, 100vw" className="aspect-[5/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"/><span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue">{item.tag}</span></div>
                <div className="p-4"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-pale text-blue"><Icon size={20}/></span><div className="mt-3 flex items-center justify-between gap-2"><h3 className="font-bold text-navy">{item.title}</h3><ArrowUpRight size={17} className="shrink-0 text-blue transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></div><p className="mt-1 text-xs font-medium text-muted">{item.category}</p></div>
              </motion.button>;
            })}
          </AnimatePresence>
        </motion.div>
        <p className="mt-6 text-xs leading-6 text-muted">Photographs indicate areas represented in the supplied project assets; they do not confirm current operating status, capacity, equipment specifications or service availability.</p>
      </Container>
      <AnimatePresence>{selected && <motion.div className="fixed inset-0 z-[100] flex items-end justify-center bg-navy/60 p-0 backdrop-blur-sm sm:items-center sm:p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) setSelected(null); }}>
        <motion.section role="dialog" aria-modal="true" aria-labelledby="facility-dialog-title" className="max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-7" initial={{ y: 28, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}>
          <div className="flex items-start justify-between gap-4"><div><p className="eyebrow">Facility information</p><h3 id="facility-dialog-title" className="mt-3 text-2xl font-bold text-navy">{selected.title}</h3></div><button type="button" onClick={() => setSelected(null)} aria-label="Close facility details" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-pale text-navy"><X size={19}/></button></div>
          <Img name={selected.image} alt={selected.alt} className="mt-5 aspect-[16/8] w-full rounded-2xl object-cover"/><p className="mt-5 text-sm leading-7 text-muted">{selected.detail}</p><a href={`tel:${hospital.landline.tel}`} className="btn-primary mt-6 w-full"><Check size={17}/> Call to confirm details</a>
        </motion.section>
      </motion.div>}</AnimatePresence>
    </section>
  );
}

export function GalleryPreview() {
  const [active, setActive] = useState(-1);
  const current = active >= 0 ? gallery[active] : null;
  const move = (step) => setActive((index) => (index + step + gallery.length) % gallery.length);
  useEffect(() => {
    if (!current) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setActive(-1);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current]);

  return <section id="gallery" className="section-shell bg-white" aria-labelledby="gallery-title">
    <Container>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div className="max-w-3xl"><SectionHead index="04" eyebrow="Hospital gallery" id="gallery-title" lead="A visual introduction to selected spaces shown in the photographs supplied with the project.">A closer look <b>inside.</b></SectionHead></div><p className="mb-10 max-w-xs text-sm leading-6 text-muted">Select any photograph to view it larger. Images are illustrative of the supplied project assets.</p></div>
      <div className="grid auto-rows-[145px] grid-cols-2 gap-3 sm:auto-rows-[190px] sm:grid-cols-3 lg:auto-rows-[210px] lg:grid-cols-4">
        {gallery.map((item, index) => <Reveal key={item.img} delay={index * .04} className={index === 0 ? "col-span-2 row-span-2" : ""}><button type="button" onClick={() => setActive(index)} aria-label={`View image: ${item.alt}`} className="brand-card group relative h-full w-full overflow-hidden rounded-2xl bg-blue-pale text-left focus-visible:outline-offset-4"><Img name={item.img} alt={item.alt} sizes={index === 0 ? "(min-width:1024px) 600px, 100vw" : "(min-width:1024px) 300px, 50vw"} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"/><span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/75 to-transparent p-4 pt-10 text-left text-xs font-semibold text-white opacity-100 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100">{item.alt}</span></button></Reveal>)}
      </div>
    </Container>
    <AnimatePresence>{current && <motion.div className="fixed inset-0 z-[110] flex items-center justify-center bg-[#061A32]/95 p-3 backdrop-blur-md sm:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) setActive(-1); }}>
      <motion.div role="dialog" aria-modal="true" aria-label="Hospital gallery image viewer" className="relative w-full max-w-5xl" initial={{ scale: .97, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: .98, opacity: 0 }}>
        <div className="mb-3 flex items-center justify-between gap-4 text-white"><p className="text-sm font-medium">{current.alt} <span className="ml-2 text-white/55">{active + 1} / {gallery.length}</span></p><button type="button" onClick={() => setActive(-1)} aria-label="Close gallery" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10"><X size={20}/></button></div>
        <Img name={current.img} alt={current.alt} sizes="100vw" className="max-h-[76vh] w-full rounded-2xl object-contain"/>
        <div className="mt-4 flex items-center justify-center gap-4"><button type="button" onClick={() => move(-1)} aria-label="Previous image" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10"><ChevronLeft/></button><button type="button" onClick={() => move(1)} aria-label="Next image" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10"><ChevronRight/></button></div>
      </motion.div>
    </motion.div>}</AnimatePresence>
  </section>;
}
