import { Navigation, Phone, MapPin, ParkingCircle, Ambulance, Mail } from "lucide-react";
import { Container, SectionHead } from "./ui.jsx";
import { hospital } from "../data/hospital.js";
import { telHref, withPlaceholders } from "../lib.jsx";

export default function Location() {
  const rows = [
    { icon: ParkingCircle, label: "Parking", body: withPlaceholders(hospital.parking) },
    { icon: Ambulance, label: "Ambulance", body: <>{withPlaceholders(hospital.ambulance)}. For emergencies call <a className="font-medium text-teal underline" href={telHref(hospital.emergency.tel)}>{hospital.emergency.display}</a>.</> },
  ];
  return (
    <section id="contact" aria-labelledby="loc-title" className="border-t border-line bg-white py-16 sm:py-24">
      <Container>
        <SectionHead index="10" eyebrow="Location and contact" id="loc-title">
          Find us in <b>Dattagalli, Mysuru.</b>
        </SectionHead>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-6">
            <address className="not-italic">
              <p className="flex gap-3 text-[17px] leading-relaxed text-ink"><MapPin size={22} className="mt-1 shrink-0 text-teal" aria-hidden="true" />
                <span>{hospital.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</span></p>
            </address>
            <div className="flex flex-wrap gap-3">
              <a href={hospital.mapsLink} target="_blank" rel="noopener noreferrer" className="btn-primary"><Navigation size={18} aria-hidden="true" /> Get directions (new tab)</a>
              <a href={telHref(hospital.emergency.tel)} className="btn-emergency"><Phone size={18} aria-hidden="true" /> {hospital.emergency.display}</a>
            </div>
            <ul className="divide-y divide-line border-y border-line text-[15px]">
              <li className="flex items-start gap-3 py-3"><Phone size={18} className="mt-0.5 text-teal" aria-hidden="true" /><span>Landline: <a className="font-medium text-teal underline" href={telHref(hospital.landline.tel)}>{hospital.landline.display}</a></span></li>
              <li className="flex items-start gap-3 py-3"><Mail size={18} className="mt-0.5 text-teal" aria-hidden="true" /><span>Email: <a className="font-medium text-teal underline break-all" href={`mailto:${hospital.email}`}>{hospital.email}</a></span></li>
              {rows.map(({ icon: Icon, label, body }) => (
                <li key={label} className="flex items-start gap-3 py-3"><Icon size={18} className="mt-0.5 text-teal" aria-hidden="true" /><span><span className="font-medium">{label}: </span>{body}</span></li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden rounded-md border border-line shadow-card">
            <iframe title="Map showing Supreme Multi Speciality Hospital, Dattagalli Ring Road, Mysuru" src={hospital.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[320px] w-full border-0 sm:h-[420px] lg:h-full lg:min-h-[420px]" />
          </div>
        </div>
      </Container>
    </section>
  );
}
