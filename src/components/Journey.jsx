import { Container, Reveal, SectionHead } from "./ui.jsx";
import { journey } from "../data/hospital.js";
import { withPlaceholders } from "../lib.jsx";

export default function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="bg-teal-deep py-16 text-white sm:py-24 on-dark">
      <Container>
        <header className="mb-12 max-w-3xl">
          <p className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.16em] text-white/85">04 / How it works</p>
          <h2 id="journey-title" className="display mt-4 text-[clamp(2rem,6.2vw,3.5rem)] !text-white">
            Your first visit, <b className="!text-teal-bright">step by step.</b>
          </h2>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-white/90">Knowing what to expect makes it easier. Here is the usual path.</p>
        </header>
        <Reveal>
          <ol className="grid gap-px overflow-hidden rounded-md border border-white/20 bg-white/20 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((s, i) => (
              <li key={s.title} className="bg-teal-deep p-6">
                <span className="text-[44px] font-light leading-none text-teal-bright tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-[22px] font-medium">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/90">{withPlaceholders(s.text)}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
