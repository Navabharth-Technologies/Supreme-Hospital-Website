import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Container, Img, SectionHead } from "./ui.jsx";

const photos = [
  { name: "building-sign", title: "Hospital building sign", alt: "Supreme Multi Speciality Hospital building sign" },
  { name: "reception-desk", title: "Reception", alt: "Reception desk at Supreme Multi Speciality Hospital" },
  { name: "waiting-area", title: "Waiting area", alt: "Hospital waiting area with seating" },
  { name: "consultation-room", title: "Consultation room", alt: "Hospital consultation room" },
  { name: "corridor", title: "Hospital corridor", alt: "Hospital corridor" },
  { name: "emergency-ward", title: "Emergency ward", alt: "Hospital emergency ward" },
  { name: "observation-beds", title: "Observation beds", alt: "Hospital observation beds" },
  { name: "operation-theatre", title: "Operation theatre", alt: "Hospital operation theatre" },
  { name: "operation-theatre-2", title: "Surgical facilities", alt: "Hospital operating theatre and surgical equipment" },
  { name: "recovery-area", title: "Recovery area", alt: "Hospital recovery area" },
  { name: "patient-room", title: "Patient room", alt: "Hospital patient room" },
  { name: "pharmacy", title: "Pharmacy", alt: "Hospital pharmacy" },
  { name: "laboratory", title: "Laboratory", alt: "Hospital laboratory and diagnostic equipment" },
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const photo = photos[activeIndex];

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % photos.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [activeIndex, paused]);

  const move = (offset) => {
    setActiveIndex((current) => (current + offset + photos.length) % photos.length);
  };

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="border-y border-line bg-white py-16 sm:py-24">
      <Container>
        <SectionHead index="07" eyebrow="Hospital gallery" id="gallery-title" lead="Take a look at our hospital spaces and facilities. The gallery advances automatically; use the arrows or image selectors to browse.">
          A closer look at <b>our hospital.</b>
        </SectionHead>

        <div
          className="relative overflow-hidden rounded-md border border-line bg-navy shadow-lift"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
          }}
        >
          <div className="relative h-[min(42svh,360px)] sm:h-[min(58svh,520px)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={photo.name}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
              >
                {photo.name === "building-sign" ? (
                  <img
                    src={`${import.meta.env.BASE_URL}images/building-sign-1190.webp`}
                    srcSet={`${import.meta.env.BASE_URL}images/building-sign-595.webp 595w, ${import.meta.env.BASE_URL}images/building-sign-1190.webp 1190w`}
                    sizes="(min-width: 1024px) 90vw, 100vw"
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Img
                    name={photo.name}
                    alt={photo.alt}
                    sizes="(min-width: 1024px) 90vw, 100vw"
                    className="h-full w-full object-cover"
                  />
                )}
              </motion.div>
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/35 to-transparent px-5 pb-5 pt-20 sm:px-8 sm:pb-7">
              <p className="text-xl font-medium text-white sm:text-2xl">{photo.title}</p>
              <p className="mt-1 text-sm text-white/80">{activeIndex + 1} of {photos.length}</p>
            </div>

            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous gallery photo"
              className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-navy/75 text-white shadow-card transition-colors hover:bg-navy sm:left-5"
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next gallery photo"
              className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-navy/75 text-white shadow-card transition-colors hover:bg-navy sm:right-5"
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-2" aria-label="Choose a gallery photo">
          {photos.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show photo ${index + 1}: ${item.title}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={`h-3 rounded-full transition-all motion-reduce:transition-none ${
                index === activeIndex ? "w-8 bg-teal" : "w-3 bg-line hover:bg-teal/60"
              }`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
