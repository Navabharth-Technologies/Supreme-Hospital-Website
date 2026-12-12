import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Star } from "lucide-react";
import { Container, SectionHead } from "./ui.jsx";
import { hospital, reviews } from "../data/hospital.js";

export default function Reviews() {
  const [i, setI] = useState(0);
  const has = reviews.length > 0;
  const r = reviews[i];
  return (
    <section id="reviews" aria-labelledby="rev-title" className="py-16 sm:py-24">
      <Container>
        <SectionHead index="07" eyebrow="Testimonials" id="rev-title">
          What families <b>say about us.</b>
        </SectionHead>
        {has ? (
          <div className="max-w-3xl">
            <figure aria-live="polite" className="rounded-md border border-line bg-white p-6 shadow-card sm:p-8">
              <div className="flex items-center gap-2">
                {r.featured && <span className="rounded-sm bg-terra-soft px-2.5 py-1 text-[12px] font-semibold text-emergency">{r.featured}</span>}
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted"><Star size={16} fill="currentColor" className="text-terra" aria-hidden="true" /> Google review</span>
              </div>
              <blockquote className="mt-4 text-[20px] font-light leading-relaxed tracking-editorial">{r.text}</blockquote>
              <figcaption className="mt-5 text-[15px] text-muted">{r.name} · {r.date}</figcaption>
            </figure>
            <div className="mt-4 flex items-center gap-2">
              <button type="button" aria-label="Previous review" onClick={() => setI((i - 1 + reviews.length) % reviews.length)} className="btn-outline !px-3"><ChevronLeft size={20} /></button>
              <button type="button" aria-label="Next review" onClick={() => setI((i + 1) % reviews.length)} className="btn-outline !px-3"><ChevronRight size={20} /></button>
              <span className="ml-2 text-[14px] text-muted">{i + 1} / {reviews.length}</span>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl rounded-md border border-dashed border-[#C28A2E] bg-[#FFF8E8] p-6 sm:p-8">
            <p className="text-[17px] leading-relaxed text-[#4a2800]">
              <span className="ph">[PLACEHOLDER]</span> Verified Google reviews will appear here. We do not publish invented or paraphrased testimonials.
            </p>
            {hospital.googleReviewsUrl ? (
              <a href={hospital.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline mt-5">
                Read our reviews on Google <ExternalLink size={16} aria-hidden="true" />
              </a>
            ) : (
              <p className="mt-3 text-[14px] text-[#4a2800]">Google reviews link: <span className="ph">[PLACEHOLDER]</span></p>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
