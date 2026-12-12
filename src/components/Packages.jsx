import { ArrowUpRight } from "lucide-react";
import { Container, Reveal, SectionHead } from "./ui.jsx";
import { packages } from "../data/hospital.js";
export default function Packages({ onBook }) {
  return (
    <section id="packages" aria-labelledby="pkg-title" className="border-y border-line bg-white py-16 sm:py-24">
      <Container>
        <SectionHead index="06" eyebrow="Health packages" id="pkg-title" lead="Explore sample preventive care options. Confirm the available tests and final price with the hospital before booking.">
          Preventive <b>checkups</b>, planned in advance.
        </SectionHead>
        <ul className="grid gap-4 md:grid-cols-3">
            {packages.map((p, index) => (
              <Reveal as="li" key={p.id} delay={index * 0.08} className="hover-lift flex flex-col rounded-md border border-line bg-paper p-6">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-teal-deep">Preventive care package</p>
                <h3 className="mt-3 text-[22px] font-medium tracking-editorial">{p.name}</h3>
                <dl className="mt-5 space-y-3 text-[15px]">
                  <div><dt className="text-muted">Tests included</dt><dd className="mt-1">{p.tests}</dd></div>
                  <div><dt className="text-muted">Starting price</dt><dd className="mt-1">{p.price}</dd></div>
                  <div><dt className="text-muted">Suitable for</dt><dd className="mt-1">{p.suits}</dd></div>
                </dl>
                <a href="#appointment" onClick={(event) => { event.preventDefault(); onBook({ reason: `Enquiry about: ${p.name}` }); }} className="mt-auto inline-flex min-h-[44px] items-center gap-1 pt-5 text-[15px] font-medium text-teal hover:underline">
                  Enquire about this package <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </Reveal>
            ))}
        </ul>
      </Container>
    </section>
  );
}
