import { useEffect, useState } from "react";
import { Phone, CalendarCheck, MessageCircle } from "lucide-react";
import { hospital } from "../data/hospital.js";
import { telHref, waHref } from "../lib.jsx";

/** Sticky bottom bar (mobile only). Priority: Call Emergency > Book > WhatsApp.
 *  Hides while a form control is focused so it never covers inputs or the on-screen keyboard area. */
export default function MobileBar({ onBook }) {
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const isField = (el) => el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName);
    const onIn = (e) => isField(e.target) && setTyping(true);
    const onOut = () => setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  if (typing) return null;

  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 pt-2 shadow-[0_-6px_20px_-12px_rgba(0,0,0,.35)] md:hidden"
      style={{ paddingBottom: "calc(8px + env(safe-area-inset-bottom))" }}
    >
      <div className="grid grid-cols-[1.7fr_1fr_1fr] gap-2">
        <a href={telHref(hospital.emergency.tel)} className="btn-emergency min-h-[52px] flex-col gap-0 px-2 leading-tight">
          <span className="flex items-center gap-1.5 text-[15px] font-semibold"><Phone size={18} aria-hidden="true" /> Call Emergency</span>
        </a>
        <a href="#appointment" onClick={(event) => { event.preventDefault(); onBook?.({}); }} className="btn-primary min-h-[52px] px-2 text-[14px]">
          <CalendarCheck size={18} aria-hidden="true" /> Book
        </a>
        <a
          href={waHref(hospital.whatsapp.number, "Hello Supreme Multi Speciality Hospital, I would like some help.")}
          target="_blank" rel="noopener noreferrer"
          className="btn min-h-[52px] border border-line bg-white px-2 text-[14px] text-ink"
          aria-label="WhatsApp us (opens in a new tab)"
        >
          <MessageCircle size={18} className="text-leaf" aria-hidden="true" /> Chat
        </a>
      </div>
    </nav>
  );
}
