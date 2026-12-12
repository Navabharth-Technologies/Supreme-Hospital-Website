import { Phone, MessageCircle, ShieldQuestion } from "lucide-react";
import { Container, Reveal, SectionHead } from "./ui.jsx";
import { hospital } from "../data/hospital.js";
import { telHref, waHref } from "../lib.jsx";

export default function Insurance() {
  return (
    <section id="insurance" aria-labelledby="ins-title" className="py-16 sm:py-24">
      <Container>
        <SectionHead index="05" eyebrow="Insurance and cashless" id="ins-title">
          Ask before you arrive: <b>is my policy accepted?</b>
        </SectionHead>
        <Reveal>
          <div className="grid gap-6 rounded-md border border-line bg-white p-6 shadow-card sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
            <div>
              <ShieldQuestion size={30} className="text-teal" aria-hidden="true" />
              <h3 className="mt-4 text-[24px] font-medium tracking-editorial">Contact us to confirm</h3>
              <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-muted">
                Insurance coverage varies by policy and admission plan. Share your insurer, TPA or scheme name, and our team will confirm the details before admission.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={telHref(hospital.landline.tel)} className="btn-primary"><Phone size={18} aria-hidden="true" /> Call {hospital.landline.display}</a>
                <a href={waHref(hospital.whatsapp.number, "Hello, I would like to confirm whether my insurance / scheme is accepted. Insurer / scheme: ")} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <MessageCircle size={18} aria-hidden="true" /> WhatsApp (new tab)
                </a>
              </div>
            </div>
            <div className="rounded-md bg-paper p-5">
              <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted">Accepted insurers and schemes</p>
              <ul className="mt-4 space-y-3 text-[15px]">
                <li className="flex items-center justify-between gap-3 border-b border-line pb-3"><span>Private insurers / TPAs</span><span className="text-muted">Confirmation required</span></li>
                <li className="flex items-center justify-between gap-3 border-b border-line pb-3"><span>Government schemes</span><span className="text-muted">Confirmation required</span></li>
                <li className="flex items-center justify-between gap-3"><span>Cashless facility</span><span className="text-muted">Confirmation required</span></li>
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
