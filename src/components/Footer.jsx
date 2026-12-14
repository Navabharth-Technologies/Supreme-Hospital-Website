import { useState } from "react";
import { Mail } from "lucide-react";
import Logo from "./Logo.jsx";
import { Container } from "./ui.jsx";
import { hospital } from "../data/hospital.js";
import { telHref } from "../lib.jsx";

const quick = [["#departments", "Departments"], ["#doctors", "Doctors"], ["#packages", "Health packages"], ["#insurance", "Insurance"], ["#faq", "FAQ"], ["#appointment", "Book appointment"], ["#contact", "Contact"]];

export default function Footer({ onBook }) {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const sub = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return setErr("Enter a valid email address.");
    setErr("");
    window.location.href = `mailto:${hospital.bookingEmail}?subject=${encodeURIComponent("Newsletter subscription request")}&body=${encodeURIComponent(`Please add ${email} to the hospital updates list.`)}`;
  };
  return (
    <footer className="on-dark bg-navy-deep text-white">
      <Container className="grid grid-cols-1 gap-10 py-14 md:grid-cols-[1.3fr_1fr_1.3fr]">
        <div>
          <a href="#top" className="inline-flex rounded-sm" aria-label="Supreme Multi Speciality Hospital home">
            <Logo onDark />
          </a>
          <p className="mt-4 text-[15px] text-white/85">{hospital.tagline}.</p>
          <address className="mt-4 text-[14px] not-italic leading-relaxed text-white/85">{hospital.address.full}</address>
          <p className="mt-3 text-[14px]">Emergency: <a className="font-semibold underline" href={telHref(hospital.emergency.tel)}>{hospital.emergency.display}</a><br />Landline: <a className="underline" href={telHref(hospital.landline.tel)}>{hospital.landline.display}</a></p>
        </div>
        <nav aria-label="Footer">
          <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-white/75">Quick links</p>
          <ul className="mt-3">
            {quick.map(([h, l]) => <li key={h}><a href={h} onClick={h === "#appointment" ? (event) => { event.preventDefault(); onBook?.({}); } : undefined} className="inline-flex min-h-[40px] items-center text-[15px] text-white/90 hover:text-white hover:underline">{l}</a></li>)}
          </ul>
        </nav>
        <form onSubmit={sub} noValidate>
          <label htmlFor="nl" className="text-[12px] font-medium uppercase tracking-[0.16em] text-white/75">Hospital updates</label>
          <p className="mt-2 text-[14px] text-white/85">Opens an email to the hospital asking to be added to updates. Nothing is stored on this site.</p>
          <div className="mt-3 flex gap-2">
            <input id="nl" type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" aria-invalid={err ? "true" : undefined} aria-describedby={err ? "nl-err" : undefined} className="h-12 min-w-0 flex-1 rounded-md border border-white/30 bg-white/10 px-3 text-[16px] text-white placeholder:text-white/60 focus:border-white focus:outline-none" />
            <button type="submit" className="btn-light shrink-0 px-4"><Mail size={18} aria-hidden="true" /> Subscribe</button>
          </div>
          {err && <p id="nl-err" className="mt-2 text-[13px] font-medium text-[#FFD2C2]">{err}</p>}
        </form>
      </Container>
      <div className="border-t border-white/15">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-5 text-[13px] leading-relaxed text-white/80">
          <p>© {new Date().getFullYear()} Supreme Multi Speciality Hospital</p>
          <p className="flex items-center gap-2 whitespace-nowrap">
            <span>Powered By</span>
            <a
              href="https://www.navabharathtechnologies.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center rounded-sm bg-white px-2 py-1 transition-opacity hover:opacity-90"
              aria-label="Visit Navabharath Technologies"
            >
              <img
                src={`${import.meta.env.BASE_URL}navabharath-technologies-logo.png`}
                alt="Navabharath Technologies"
                className="h-9 w-auto"
              />
            </a>
          </p>
        </Container>
      </div>
    </footer>
  );
}
