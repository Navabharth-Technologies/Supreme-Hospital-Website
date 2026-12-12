import { Phone, Clock, MapPin, Pill } from "lucide-react";
import { Container, Reveal } from "./ui.jsx";
import { hospital } from "../data/hospital.js";
import { telHref } from "../lib.jsx";

export default function QuickInfo() {
  const cells = [
    {
      icon: Phone, label: "Emergency, 24/7",
      body: <a href={telHref(hospital.emergency.tel)} className="text-[26px] font-semibold tracking-tight text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">{hospital.emergency.display}</a>,
    },
    { icon: Clock, label: "OPD timings", body: <p className="text-[17px] text-white">{hospital.opdTimings}</p> },
    { icon: MapPin, label: "Address", body: <p className="text-[15px] leading-snug text-white">{hospital.address.full}</p> },
    { icon: Pill, label: "Pharmacy", body: <p className="text-[17px] font-medium text-white">Open 24/7</p> },
  ];
  return (
    <section aria-label="Quick information" className="on-dark bg-teal-deep text-white">
      <Container>
        <dl className="grid divide-y divide-white/15 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {cells.map(({ icon: Icon, label, body }, index) => (
            <Reveal as="div" key={label} delay={index * 0.06} className="flex gap-4 py-6 lg:px-6 lg:first:pl-0">
              <Icon size={22} className="mt-1 shrink-0 text-teal-bright" aria-hidden="true" />
              <div>
                <dt className="text-[12px] font-medium uppercase tracking-[0.16em] text-white/80">{label}</dt>
                <dd className="mt-1.5">{body}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
