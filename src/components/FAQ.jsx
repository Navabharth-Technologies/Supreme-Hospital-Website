import { useState } from "react";
import { Plus } from "lucide-react";
import { Container, SectionHead } from "./ui.jsx";
import { faqs } from "../data/hospital.js";
import { withPlaceholders } from "../lib.jsx";

function Item({ f, i, open, toggle }) {
  const bid = `faq-btn-${i}`, pid = `faq-panel-${i}`;
  return (
    <div className="border-b border-line">
      <h3>
        <button id={bid} type="button" aria-expanded={open} aria-controls={pid} onClick={toggle}
          className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-[18px] font-medium text-ink hover:text-teal">
          <span>{f.q}</span>
          <Plus size={20} aria-hidden="true" className={`shrink-0 text-teal transition-transform motion-reduce:transition-none ${open ? "rotate-45" : ""}`} />
        </button>
      </h3>
      <div id={pid} role="region" aria-labelledby={bid}
        className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <p className="max-w-2xl pb-5 text-[16px] leading-relaxed text-muted" {...(open ? {} : { inert: "" })}>{withPlaceholders(f.a)}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-y border-line bg-white py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <SectionHead index="08" eyebrow="FAQ" id="faq-title" lead="Quick answers about visits, booking and billing.">
          Questions <b>families ask.</b>
        </SectionHead>
        <div className="border-t border-line">
          {faqs.map((f, i) => <Item key={f.q} f={f} i={i} open={openIdx === i} toggle={() => setOpenIdx(openIdx === i ? -1 : i)} />)}
        </div>
      </Container>
    </section>
  );
}
