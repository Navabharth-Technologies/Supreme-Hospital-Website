import { useEffect, useState } from "react";
import { Phone, Menu, X, CalendarCheck } from "lucide-react";
import Logo from "./Logo.jsx";
import { hospital } from "../data/hospital.js";
import { telHref } from "../lib.jsx";

const links = [
  { href: "#about-us", label: "About" },
  { href: "#departments", label: "Departments" },
  { href: "#doctors", label: "Doctors" },
  { href: "#journey", label: "Your visit" },
  { href: "#insurance", label: "Insurance" },
  { href: "#packages", label: "Packages" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ onBook }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(() => window.location.hash || "#about-us");

  useEffect(() => {
    let ticking = false;

    const updateActiveLink = () => {
      const marker = 180;
      let current = "#about-us";

      links.forEach(({ href }) => {
        const section = document.querySelector(href);
        if (section && section.getBoundingClientRect().top <= marker) current = href;
      });

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = "#contact";
      }

      setActive(current);
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateActiveLink);
    };

    const onHashChange = () => {
      if (window.location.hash) setActive(window.location.hash);
    };

    updateActiveLink();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-white/85 backdrop-blur-md supports-[backdrop-filter]:bg-white/70">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-navy focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-8">
        <a href="#top" aria-label="Supreme Multi Speciality Hospital, home" className="shrink-0">
          <Logo compact />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-3 whitespace-nowrap xl:flex 2xl:gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setActive(l.href)}
              aria-current={active === l.href ? "location" : undefined}
              className={`relative whitespace-nowrap py-3 text-[13px] font-medium transition-[color,transform] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-teal after:transition-transform motion-safe:hover:-translate-y-0.5 ${
                active === l.href
                  ? "text-teal after:scale-x-100"
                  : "text-ink/80 after:scale-x-0 hover:text-teal"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={telHref(hospital.emergency.tel)} className="btn-emergency min-h-[44px] whitespace-nowrap px-3.5 sm:px-5" aria-label={`Emergency, call ${hospital.emergency.display}`}>
            <Phone size={18} aria-hidden="true" />
            <span className="hidden whitespace-nowrap text-[14px] min-[400px]:inline sm:text-[15px]">Emergency</span>
            <span className="hidden whitespace-nowrap text-white/90 2xl:inline">{hospital.emergency.display}</span>
          </a>
          <a href="#appointment" onClick={(event) => { event.preventDefault(); onBook?.({}); }} className="btn-outline hidden min-h-[44px] md:inline-flex">
            <CalendarCheck size={18} aria-hidden="true" /> Book Appointment
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line bg-white text-ink xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100dvh-68px)] overflow-y-auto overscroll-contain border-t border-line bg-white xl:hidden">
          <ul className="mx-auto max-w-[1600px] px-4 py-2 sm:px-8">
            {links.map((l) => (
              <li key={l.href} className="border-b border-line/70 last:border-0">
                <a
                  href={l.href}
                  onClick={() => {
                    setActive(l.href);
                    setOpen(false);
                  }}
                  aria-current={active === l.href ? "location" : undefined}
                  className={`flex min-h-[48px] whitespace-nowrap items-center rounded-md px-3 text-[16px] font-medium transition-colors ${
                    active === l.href ? "bg-teal-mist text-teal-deep" : "text-ink hover:bg-paper"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
