import { useEffect, useRef, useState } from "react";
import { Mail, MessageCircle, AlertCircle, CheckCircle2, X, Phone } from "lucide-react";
import { hospital, doctors, doctorDepartments } from "../data/hospital.js";
import { telHref, waHref } from "../lib.jsx";

const todayStr = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
const initial = { name: "", phone: "", email: "", doctorId: "", department: "", date: "", time: "", reason: "", consent: false };
const specialities = doctorDepartments;
const firstDoctorFor = (departmentId) => doctors.find((doctor) => doctor.dept === departmentId);

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter the patient's full name.";
  const digits = v.phone.replace(/[\s\-()]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, "");
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = "Enter a valid 10-digit Indian mobile number.";
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = "Enter a valid email address, or leave it blank.";
  if (!v.date) e.date = "Choose your preferred date.";
  else if (v.date < todayStr()) e.date = "Date cannot be in the past.";
  if (!v.time) e.time = "Choose a preferred time of day.";
  if (v.reason.length > 300) e.reason = "Please keep this under 300 characters.";
  if (!v.consent) e.consent = "Please confirm to continue.";
  return e;
}

function buildSummary(v) {
  const doc = doctors.find((d) => String(d.id) === String(v.doctorId));
  const dept = doctorDepartments.find((d) => d.id === v.department);
  return [
    "APPOINTMENT REQUEST (not confirmed)",
    `Patient name: ${v.name.trim()}`,
    `Phone: ${v.phone.trim()}`,
    v.email ? `Email: ${v.email.trim()}` : null,
    `Doctor: ${doc ? doc.name : "No preference"}`,
    `Speciality: ${dept ? dept.name : "Not specified"}`,
    `Preferred date: ${v.date}`,
    `Preferred time: ${v.time}`,
    v.reason ? `Reason / notes: ${v.reason.trim()}` : null,
  ].filter(Boolean).join("\n");
}

function Field({ id, label, error, hint, children }) {
  return (
    <div>
      <div className="relative">{children}</div>
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-[13px] text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 flex items-start gap-1.5 text-[13px] font-medium text-emergency">
          <AlertCircle size={15} className="mt-px shrink-0" aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}

const base = "peer block w-full rounded-md border bg-white px-3.5 pb-2 pt-6 text-[16px] text-ink focus:outline-none focus:ring-2 focus:ring-teal/30 min-h-[56px]";
const lbl = "pointer-events-none absolute left-3.5 top-2 text-[12px] font-medium text-muted transition-all peer-placeholder-shown:top-[17px] peer-placeholder-shown:text-[16px] peer-focus:top-2 peer-focus:text-[12px] peer-focus:text-teal-deep motion-reduce:transition-none";
const cls = (err) => `${base} ${err ? "border-emergency" : "border-line focus:border-teal"}`;
const aria = (id, e, hint) => ({ "aria-invalid": e ? "true" : undefined, "aria-describedby": e ? `${id}-err` : hint ? `${id}-hint` : undefined });

export default function AppointmentForm({ prefill, open, onClose }) {
  const dialogRef = useRef(null);
  const [v, setV] = useState(initial);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);
  const set = (k) => (e) => setV((p) => ({ ...p, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!prefill) return;
    const selectedDoctor = doctors.find((doctor) => String(doctor.id) === String(prefill.doctorId));
    const departmentId = selectedDoctor?.dept || prefill.department;
    const defaultDoctor = selectedDoctor || (departmentId ? firstDoctorFor(departmentId) : null);
    setV((previous) => ({
      ...previous,
      ...(departmentId ? {
        department: departmentId,
        doctorId: defaultDoctor ? String(defaultDoctor.id) : "",
      } : {}),
      ...(prefill.reason ? { reason: prefill.reason } : {}),
    }));
  }, [prefill]);

  function submit(kind) {
    return (ev) => {
      ev.preventDefault();
      const errs = validate(v);
      setErrors(errs);
      const first = Object.keys(errs)[0];
      if (first) {
        document.getElementById(`f-${first}`)?.focus();
        return;
      }
      const summary = buildSummary(v);
      if (kind === "email") {
        const subject = `Appointment request: ${v.name.trim()} (${v.date})`;
        window.location.href = `mailto:${hospital.bookingEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary + "\n\nPlease confirm the appointment by reply.")}`;
      } else {
        window.open(waHref(hospital.whatsapp.number, summary), "_blank", "noopener");
      }
      setToast(kind);
    };
  }

  return (
    <dialog
      ref={dialogRef}
      id="appointment"
      aria-labelledby="appt-title"
      onCancel={(event) => event.preventDefault()}
      className="m-auto max-h-[96dvh] w-[min(96vw,64rem)] overflow-hidden rounded-xl border-0 bg-white p-0 text-ink shadow-lift backdrop:bg-navy-deep/75 backdrop:backdrop-blur-sm"
    >
      <div className="max-h-[96dvh] overflow-y-auto">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-line bg-white/95 px-4 py-2 backdrop-blur sm:px-6">
          <div>
            <p className="eyebrow">Appointment request</p>
            <h2 id="appt-title" className="mt-1 text-[24px] font-medium tracking-editorial text-ink sm:text-[30px]">Request an appointment</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close appointment form" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-paper">
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <div className="p-4">
          <div className="mb-2 grid gap-2 sm:grid-cols-2">
            <p className="rounded-md border border-[#C28A2E]/70 bg-[#FFF8E8] p-3 text-[13px] leading-relaxed text-[#4a2800]">
              <strong>This is a request, not a confirmed booking.</strong> Your appointment is confirmed only when our team replies.
            </p>
            <div className="flex items-center justify-between gap-2 rounded-md border border-emergency/40 bg-white p-3">
              <p className="text-[13px] font-medium text-ink">Emergency?</p>
              <a href={telHref(hospital.emergency.tel)} className="btn-emergency min-h-[40px] px-3 text-[13px]"><Phone size={17} aria-hidden="true" /> Call {hospital.emergency.display}</a>
            </div>
          </div>
          <form noValidate onSubmit={submit("email")} className="rounded-md border border-line bg-white p-3 shadow-card sm:p-4" aria-describedby="form-note">
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            <Field id="f-name" error={errors.name}>
              <input id="f-name" value={v.name} onChange={set("name")} placeholder=" " autoComplete="name" required className={cls(errors.name)} {...aria("f-name", errors.name)} />
              <label htmlFor="f-name" className={lbl}>Patient name *</label>
            </Field>
            <Field id="f-phone" error={errors.phone}>
              <input id="f-phone" type="tel" inputMode="tel" value={v.phone} onChange={set("phone")} placeholder=" " autoComplete="tel" required className={cls(errors.phone)} {...aria("f-phone", errors.phone)} />
              <label htmlFor="f-phone" className={lbl}>Mobile number *</label>
            </Field>
            <Field id="f-email" error={errors.email} hint="Optional">
              <input id="f-email" type="email" inputMode="email" value={v.email} onChange={set("email")} placeholder=" " autoComplete="email" className={cls(errors.email)} {...aria("f-email", errors.email, true)} />
              <label htmlFor="f-email" className={lbl}>Email</label>
            </Field>
            <Field id="f-department" hint="Optional">
              <select id="f-department" value={v.department} onChange={(event) => {
                const department = event.target.value;
                const firstDoctor = department ? firstDoctorFor(department) : null;
                setV((previous) => ({
                  ...previous,
                  department,
                  doctorId: firstDoctor ? String(firstDoctor.id) : "",
                }));
              }} className={cls()} {...aria("f-department", null, true)}>
                <option value="">Any / not sure</option>
                {specialities.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
              <label htmlFor="f-department" className="pointer-events-none absolute left-3.5 top-2 text-[12px] font-medium text-muted">Speciality</label>
            </Field>
            <div className="sm:col-span-2 lg:col-span-1">
              <Field id="f-doctorId" hint="A department preselects its first listed doctor. Choose another from the list if needed.">
                <select id="f-doctorId" value={v.doctorId} onChange={(e) => {
                  const doctorId = e.target.value;
                  const selectedDoctor = doctors.find((d) => String(d.id) === doctorId);
                  setV((p) => ({
                    ...p,
                    doctorId,
                    department: selectedDoctor?.dept || p.department,
                  }));
                }} className={cls()} {...aria("f-doctorId", null, true)}>
                  <option value="">No preference</option>
                  {doctors.filter((d) => !v.department || d.dept === v.department).map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
                <label htmlFor="f-doctorId" className="pointer-events-none absolute left-3.5 top-2 text-[12px] font-medium text-muted">Preferred doctor</label>
              </Field>
            </div>
            <Field id="f-date" error={errors.date}>
              <input id="f-date" type="date" min={todayStr()} value={v.date} onChange={set("date")} required className={cls(errors.date)} {...aria("f-date", errors.date)} />
              <label htmlFor="f-date" className="pointer-events-none absolute left-3.5 top-2 text-[12px] font-medium text-muted">Preferred date *</label>
            </Field>
            <Field id="f-time" error={errors.time} hint="Select a preferred time. The hospital team will confirm the appointment.">
              <select id="f-time" value={v.time} onChange={set("time")} required className={cls(errors.time)} {...aria("f-time", errors.time, true)}>
                <option value="">Select</option>
                <option>Morning</option><option>Afternoon</option><option>Evening</option><option>Any time</option>
              </select>
              <label htmlFor="f-time" className="pointer-events-none absolute left-3.5 top-2 text-[12px] font-medium text-muted">Preferred time *</label>
            </Field>
            <div className="sm:col-span-2 lg:col-span-2">
              <Field id="f-reason" error={errors.reason} hint={`${v.reason.length}/300. Optional. Please do not include sensitive medical details.`}>
                <textarea id="f-reason" rows={3} maxLength={300} value={v.reason} onChange={set("reason")} placeholder=" " className={`${cls(errors.reason)} resize-y`} {...aria("f-reason", errors.reason, true)} />
                <label htmlFor="f-reason" className={lbl}>Reason for visit</label>
              </Field>
            </div>
          </div>

          <div className="mt-3">
            <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-snug text-ink">
              <input id="f-consent" type="checkbox" checked={v.consent} onChange={set("consent")} className="mt-0.5 h-6 w-6 shrink-0 accent-[#007F73]" aria-invalid={errors.consent ? "true" : undefined} aria-describedby={errors.consent ? "f-consent-err" : undefined} />
              <span>I understand this is a request, not a confirmed appointment, and I agree to send these details to the hospital.</span>
            </label>
            {errors.consent && <p id="f-consent-err" className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-emergency"><AlertCircle size={15} aria-hidden="true" /> {errors.consent}</p>}
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <button type="submit" className="btn-primary min-h-[52px]"><Mail size={18} aria-hidden="true" /> Send request by email</button>
            <button type="button" onClick={submit("whatsapp")} className="btn-outline min-h-[52px]"><MessageCircle size={18} aria-hidden="true" /> Send via WhatsApp</button>
          </div>
          <p id="form-note" className="mt-3 text-[13px] leading-relaxed text-muted">
            Frontend-only form: nothing is stored on this website. The button opens your email app or WhatsApp with the details filled in; you press Send. If it does not open, call {hospital.landline.display}.
          </p>
          </form>
        </div>
      {toast && (
        <div role="status" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-md rounded-md border border-teal/30 bg-white p-4 shadow-lift sm:bottom-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
            <div className="flex-1 text-[14px] leading-relaxed text-ink">
              <p className="font-semibold">Request prepared, not yet sent</p>
              <p className="mt-1 text-muted">
                {toast === "email" ? "Your email app should have opened. Press Send there to submit." : "WhatsApp should have opened in a new tab. Press Send there to submit."} This does not confirm an appointment. If nothing opened, call{" "}
                <a className="font-medium text-teal underline" href={telHref(hospital.landline.tel)}>{hospital.landline.display}</a>.
              </p>
            </div>
            <button type="button" onClick={() => setToast(null)} aria-label="Dismiss message" className="-mr-2 -mt-2 inline-flex h-11 w-11 items-center justify-center text-muted hover:text-ink"><X size={18} /></button>
          </div>
        </div>
      )}
      </div>
    </dialog>
  );
}
