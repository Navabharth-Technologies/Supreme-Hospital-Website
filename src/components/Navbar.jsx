import { useEffect, useState } from "react";
import { Phone, Menu, X, CalendarCheck } from "lucide-react";
import Logo from "./Logo.jsx";
import { hospital } from "../data/hospital.js";
import { telHref } from "../lib.jsx";

const links = [
  { href: "#about-us", label: "About Us" },
  { href: "#departments", label: "Departments" },
  { href: "#doctors", label: "Doctors" },
  { href: "#packages", label: "Health packages" },
  { href: "#insurance", label: "Insurance" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ onBook }) {
  const [open, setOpen] = useState(false);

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

        <nav aria-label="Primary" className="hidden items-center gap-3 whitespace-nowrap xl:flex xl:gap-4">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="whitespace-nowrap text-[14px] font-medium text-ink/80 transition-colors hover:text-teal">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={telHref(hospital.emergency.tel)} className="btn-emergency min-h-[44px] whitespace-nowrap px-3.5 sm:px-5" aria-label={`Emergency, call ${hospital.emergency.display}`}>
            <Phone size={18} aria-hidden="true" />
            <span className="whitespace-nowrap text-[14px] sm:text-[15px]">Emergency</span>
            <span className="hidden whitespace-nowrap text-white/90 xl:inline">{hospital.emergency.display}</span>
          </a>
          <a href="#appointment" onClick={() => onBook?.({})} className="btn-outline hidden min-h-[44px] md:inline-flex">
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
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-white xl:hidden">
          <ul className="mx-auto max-w-[1600px] px-4 py-2 sm:px-8">
            {links.map((l) => (
              <li key={l.href} className="border-b border-line/70 last:border-0">
                <a href={l.href} onClick={() => setOpen(false)} className="flex min-h-[48px] whitespace-nowrap items-center text-[16px] font-medium text-ink">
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
