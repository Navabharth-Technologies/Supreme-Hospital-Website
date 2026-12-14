import { ExternalLink, Star } from "lucide-react";
import { Container, Reveal, SectionHead } from "./ui.jsx";
import { hospital, reviews } from "../data/hospital.js";

export default function Reviews() {
  const has = reviews.length > 0;
  return (
    <section id="reviews" aria-labelledby="rev-title" className="py-16 sm:py-24">
      <Container>
        <SectionHead index="07" eyebrow="Testimonials" id="rev-title">
          What families <b>say about us.</b>
        </SectionHead>
        {has ? (
          <Reveal>
            <div className="review-marquee overflow-hidden" aria-label="Patient Google reviews">
              <div className="review-track flex w-max gap-4 py-2 pr-4">
                {[...reviews, ...reviews].map((r, index) => (
                  <figure key={`${r.name}-${index}`} className="review-card flex h-[320px] w-[300px] flex-col rounded-md border border-line bg-white p-6 shadow-card sm:w-[360px]">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1 text-[13px] font-medium text-muted">
                        {[0, 1, 2, 3, 4].map((star) => (
                          <Star key={star} size={15} fill="currentColor" className="text-terra" aria-hidden="true" />
                        ))}
                        <span className="sr-only">5 out of 5 stars</span>
                      </span>
                      <span className="text-[12px] font-medium text-muted">Google</span>
                    </div>
                    {r.featured && <span className="mt-4 self-start rounded-sm bg-terra-soft px-2.5 py-1 text-[12px] font-semibold text-emergency">{r.featured}</span>}
                    <blockquote className="mt-4 line-clamp-[7] text-[17px] leading-7 text-ink">{r.text}</blockquote>
                    <figcaption className="mt-auto border-t border-line pt-4 text-[14px] font-medium text-navy">
                      {r.name}
                      <span className="block mt-1 text-[12px] font-normal text-muted">{r.date}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
            {hospital.googleReviewsUrl && (
              <a href={hospital.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline mt-6">
                Read more reviews on Google <ExternalLink size={16} aria-hidden="true" />
              </a>
            )}
          </Reveal>
        ) : (
          <Reveal className="max-w-3xl rounded-md border border-dashed border-[#C28A2E] bg-[#FFF8E8] p-6 sm:p-8">
            <p className="text-[17px] leading-relaxed text-[#4a2800]">
              Verified patient testimonials can be reviewed on Google.
            </p>
            {hospital.googleReviewsUrl ? (
              <a href={hospital.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline mt-5">
                Read our reviews on Google <ExternalLink size={16} aria-hidden="true" />
              </a>
            ) : (
              <p className="mt-3 text-[14px] text-[#4a2800]">View verified reviews through the official Google listing.</p>
            )}
          </Reveal>
        )}
      </Container>
    </section>
  );
}
