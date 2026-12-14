import { ArrowRight, MapPin, Users, HeartPulse, Stethoscope } from "lucide-react";
import { Container, SectionHead } from "./ui.jsx";
import { hospital, doctors } from "../data/hospital.js";

export default function AboutPage() {
  return (
    <main id="main" className="min-h-screen bg-white pt-28 sm:pt-32">
      <section className="bg-medical-soft-gradient py-14 sm:py-20">
        <Container className="grid items-start gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
          <div>
            <p className="eyebrow">About Supreme Hospital</p>
            <h1 className="display mt-5 text-[clamp(2.5rem,6vw,4.6rem)]">Care with a <span className="text-teal">human touch.</span></h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              {hospital.name} is a general multi-speciality hospital in Dattagalli, Mysuru,
              bringing general medicine, specialist consultations and essential clinical services together for local families.
            </p>
            <a href={`${import.meta.env.BASE_URL}#contact`} className="btn-primary mt-8">Contact the hospital <ArrowRight size={17}/></a>
          </div>
          <div className="rounded-md border border-line bg-white p-6 shadow-card sm:p-8">
            <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-teal-deep">Our care approach</p>
            <p className="mt-4 text-[20px] leading-8 text-navy">
              Clear communication, coordinated treatment and compassionate support from consultation to recovery.
            </p>
            <p className="mt-4 leading-7 text-muted">
              Patients can access preventive health checks, laboratory investigations, emergency support,
              pharmacy services and a range of specialist departments through one hospital team.
            </p>
          </div>
        </Container>
      </section>
      <section className="py-16 sm:py-20"><Container><SectionHead eyebrow="Our hospital" id="about-page-title" lead="An overview based on the hospital details and photographs supplied for this website.">A place focused on <b>care and support.</b></SectionHead><div className="grid gap-8 lg:grid-cols-3"><article className="rounded-3xl border border-line bg-paper p-6"><Users className="text-blue" size={26}/><h2 className="mt-4 text-xl font-bold text-navy">Consultant listings</h2><p className="mt-2 text-sm leading-7 text-muted">{doctors.length} consultant profiles are currently listed on this website. Please contact the hospital to confirm schedules and availability.</p></article><article className="rounded-3xl border border-line bg-paper p-6"><HeartPulse className="text-blue" size={26}/><h2 className="mt-4 text-xl font-bold text-navy">Care services</h2><p className="mt-2 text-sm leading-7 text-muted">The website presents multiple specialities, emergency care and pharmacy information as supplied by the hospital.</p></article><article className="rounded-3xl border border-line bg-paper p-6"><MapPin className="text-blue" size={26}/><h2 className="mt-4 text-xl font-bold text-navy">Our location</h2><p className="mt-2 text-sm leading-7 text-muted">{hospital.address.full}</p><a href={hospital.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue hover:underline">View on Google Maps <ArrowRight size={15}/></a></article></div></Container></section>
    </main>
  );
}
