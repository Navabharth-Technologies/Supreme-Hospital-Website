import { ArrowUpRight } from "lucide-react";
import { Container, Reveal, SectionHead } from "./ui.jsx";
import { packages } from "../data/hospital.js";
import { withPlaceholders } from "../lib.jsx";

export default function Packages({ onBook }) {
  return (
    <section id="packages" aria-labelledby="pkg-title" className="border-y border-line bg-white py-16 sm:py-24">
      <Container>
        <SectionHead index="06" eyebrow="Health packages" id="pkg-title" lead="Layout preview only. Package names, tests and prices are placeholders until the hospital supplies them. None of these are offers.">
          Preventive <b>checkups</b>, planned in advance.
        </SectionHead>
        <Reveal>
          <ul className="grid gap-4 md:grid-cols-3">
            {packages.map((p) => (
              <li key={p.id} className="flex flex-col rounded-md border-2 border-dashed border-[#C28A2E]/70 bg-paper p-6">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#6B3A00]">Placeholder package</p>
                <h3 className="mt-3 text-[22px] font-medium tracking-editorial">{p.name}</h3>
                <dl className="mt-5 space-y-3 text-[15px]">
                  <div><dt className="text-muted">Tests included</dt><dd className="mt-1">{withPlaceholders(p.tests)}</dd></div>
                  <div><dt className="text-muted">Price</dt><dd className="mt-1">{withPlaceholders(p.price)}</dd></div>
                  <div><dt className="text-muted">Suitable for</dt><dd className="mt-1">{withPlaceholders(p.suits)}</dd></div>
                </dl>
                <a href="#appointment" onClick={() => onBook({ reason: `Enquiry about: ${p.name}` })} className="mt-auto inline-flex min-h-[44px] items-center gap-1 pt-5 text-[15px] font-medium text-teal hover:underline">
                  Enquire about this package <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
