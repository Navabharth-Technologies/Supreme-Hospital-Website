/* ------------------------------------------------------------------
 * SINGLE SOURCE OF TRUTH for hospital content.
 * Only supplied facts live here. Anything unknown is the PH marker.
 * ------------------------------------------------------------------ */
export const PH = "[PLACEHOLDER]";

export const hospital = {
  name: "Supreme Multi Speciality Hospital",
  tagline: "Caring lives",
  address: {
    lines: ["#3/98, 3rd Stage, Dattagalli,", "Ring Road, Near Ring Convention Hall,", "Mysore-570022."],
    full: "#3/98, 3rd Stage, Dattagalli, Ring Road, Near Ring Convention Hall, Mysore-570022.",
  },
  emergency: { display: "0821-2336333", tel: "+918212336333" },
  landline: { display: "0821-4519566", tel: "+918214519566" },
  whatsapp: { display: "93536 52369", number: "919353652369" }, // assumes +91 (India)
  email: "supremhosp.nayaho@gmail.com", // public hospital email (supplied)
  bookingEmail: "somshekarb001@gmail.com", // recipient of appointment requests (supplied)
  mapsLink: "https://maps.app.goo.gl/TLB54RJYukTYujpp6",
  mapsEmbed:
    "https://www.google.com/maps?q=" +
    encodeURIComponent("Supreme Multi Speciality Hospital, Dattagalli Ring Road, Mysore 570022") +
    "&output=embed",
  googleReviewsUrl: "", // PLACEHOLDER: paste verified Google reviews URL; the link appears automatically
  opdTimings: PH,
  visitingHours: PH,
  parking: PH,
  ambulance: PH,
};

/* Doctors: names, designations, qualifications and KMC numbers EXACTLY as supplied. */
export const doctors = [
  { id: 1, name: "Dr Vijay Kumar R", designation: "Consultant Urologist / MD", qualifications: "MBBS, MS, DNB", kmc: "59376", dept: "urology" },
  { id: 2, name: "Dr Pushpalatha N", designation: "Consultant Gynaecologist", qualifications: "MBBS, DGO, DNB", kmc: "68759", dept: "gynaecology" },
  { id: 3, name: "Dr Gopi H G", designation: "Consultant Orthopaedic", qualifications: "MBBS, D.ortho, DNB", kmc: "112467", dept: "orthopaedics" },
  { id: 4, name: "Dr Yogesh", designation: "Consultant Paediatrician", qualifications: "MBBS, MD Paediatrics, Fellowship in Neonatology (IAP)", kmc: "91703", dept: "paediatrics" },
  { id: 5, name: "Dr Chethan", designation: "Consultant Paediatrician", qualifications: "MBBS, DCH", kmc: PH, dept: "paediatrics" },
  { id: 6, name: "Dr Smitha M", designation: "Consultant Paediatrician", qualifications: "MBBS, MD", kmc: "115742", dept: "paediatrics" },
  { id: 7, name: "Dr Manasa", designation: "Consultant Paediatrician Neuro physician", qualifications: "MBBS, MD (Pediatric)", kmc: "109948", dept: "paediatrics" },
  { id: 8, name: "Dr Jagadeesh", designation: "Consultant Paediatrician", qualifications: "MBBS, DCH", kmc: "88010", dept: "paediatrics" },
  { id: 9, name: "Dr Giridhar B R", designation: "Consultant General surgeon", qualifications: "MBBS, MS (Pgimer)", kmc: "35629", dept: "general-surgery" },
  { id: 10, name: "Dr Deesak", designation: "General Medicine physician", qualifications: "MBBS, MD (General Medicine)", kmc: "94145", dept: "general-medicine" },
  { id: 11, name: "Dr Dilip D K", designation: "Surgical Gastroenterologist", qualifications: "MBBS, MS general surgery, DNB surgical gastroenterology", kmc: "100509", dept: "surgical-gastroenterology" },
  { id: 12, name: "Dr Monish Kumar HR", designation: "General Medicine physician", qualifications: "MBBS, MD (General Medicine)", kmc: "99585", dept: "general-medicine" },
  // Supplied exactly as "Dr Chethan, Hepatologist | Consultant Radiologist" - not corrected. Confirm with the hospital.
  { id: 13, name: "Dr Chethan, Hepatologist", designation: "Consultant Radiologist", qualifications: "MBBS, DMRD, DNB (Radiology)", kmc: "90037", dept: "radiology" },
  { id: 14, name: "Dr Shwetha Acharya", designation: "Consultant Anaesthesiologist", qualifications: "MBBS, MD", kmc: "114339", dept: "anaesthesiology" },
  { id: 15, name: "Dr Ninad Varghese", designation: "Consultant Emergency Medicine physician / DMS", qualifications: "MBBS, MEM", kmc: "MAH 2019 0001083 KTK", dept: "emergency" },
].map((d) => ({ ...d, experience: PH, visitingDays: PH }));

/* Departments: derived from the supplied doctor list, plus facilities visible in supplied photos. */
export const departments = [
  { id: "emergency", name: "Emergency", img: "emergency-ward", alt: "Emergency and observation beds with blue privacy curtains", featured: "emergency", span: "lg:col-span-7 lg:row-span-2", note: "Emergency care is available 24/7." },
  { id: "pharmacy", name: "Pharmacy", img: "pharmacy", alt: "Pharmacy counter with medicine shelves", featured: "pharmacy", span: "lg:col-span-5", note: "Pharmacy open 24/7." },
  { id: "paediatrics", name: "Paediatrics", img: "consultation-room", alt: "Consultation room with examination couch", span: "lg:col-span-5", note: "Includes a neonatology fellowship (IAP) and a paediatric neuro physician, as listed under Doctors." },
  { id: "orthopaedics", name: "Orthopaedics", span: "lg:col-span-4" },
  { id: "gynaecology", name: "Gynaecology", span: "lg:col-span-4" },
  { id: "urology", name: "Urology", span: "lg:col-span-4" },
  // revealed by "View all specialities"
  { id: "general-medicine", name: "General Medicine", span: "lg:col-span-3", more: true },
  { id: "general-surgery", name: "General Surgery", span: "lg:col-span-3", more: true },
  { id: "surgical-gastroenterology", name: "Surgical Gastroenterology", span: "lg:col-span-3", more: true },
  { id: "radiology", name: "Radiology", span: "lg:col-span-3", more: true },
  { id: "anaesthesiology", name: "Anaesthesiology", span: "lg:col-span-3", more: true },
  { id: "laboratory", name: "Laboratory", img: "laboratory", alt: "Laboratory analyser in the hospital laboratory", span: "lg:col-span-3", more: true, facility: true, note: `Tests offered: ${PH}` },
  { id: "operation-theatre", name: "Operation Theatre", img: "operation-theatre", alt: "Operation theatre with surgical table and lights", span: "lg:col-span-3", more: true, facility: true, note: `Specifications: ${PH}` },
  { id: "recovery", name: "Recovery", img: "recovery-area", alt: "Recovery area with monitoring equipment", span: "lg:col-span-3", more: true, facility: true, note: `Capacity: ${PH}` },
];

export const stats = [
  { label: "Consultants listed on this site", value: 15, note: "Not the total number of doctors at the hospital." },
  { label: "Beds", value: null },
  { label: "Years of service", value: null },
  { label: "Patients served", value: null },
];

export const gallery = [
  { img: "reception-desk", alt: "Reception desk with the Supreme logo wall", cls: "col-span-2 row-span-2" },
  { img: "waiting-area", alt: "Waiting area with seating and plants", cls: "" },
  { img: "operation-theatre-2", alt: "Operation theatre with anaesthesia equipment", cls: "" },
  { img: "patient-room", alt: "In-patient room with an adjustable bed", cls: "" },
  { img: "observation-beds", alt: "Observation beds with blue curtains", cls: "" },
];

export const journey = [
  { title: "Book", text: "Send an appointment request online, or call us. Choose a preferred date and time." },
  { title: "Visit", text: "Come to the reception. Bring a photo ID and any earlier prescriptions or reports." },
  { title: "Diagnosis", text: "Meet your consultant. Tests, if advised, are done in the hospital laboratory." },
  { title: "Follow-up", text: `Ask the consultant for your review date. Follow-up process: ${PH}` },
];

export const packages = [
  { id: "master", name: "Master Health Checkup", tests: PH, price: PH, suits: PH },
  { id: "senior", name: "Senior Citizen Package", tests: PH, price: PH, suits: PH },
  { id: "women", name: "Women's Health Package", tests: PH, price: PH, suits: PH },
];

export const faqs = [
  { q: "What are the visiting hours?", a: `Visiting hours: ${PH}. Please call ${"0821-4519566"} to confirm before you travel.` },
  { q: "Which documents should I bring?", a: `Typical guidance: a photo ID, any earlier prescriptions and reports, and your insurance or scheme card if you have one. Hospital to confirm the official list: ${PH}.` },
  { q: "How do I book an appointment?", a: "Use the appointment form on this page. It opens a pre-filled email or WhatsApp message that you send to us. Submitting a request does not confirm an appointment. You can also call 0821-4519566." },
  { q: "Will I get a confirmation?", a: `Your appointment is confirmed only when our team replies to you. Expected response time: ${PH}.` },
  { q: "Is emergency care available at night?", a: "Yes. Emergency is available 24/7. Call 0821-2336333." },
  { q: "Is the pharmacy open 24/7?", a: "Yes. The pharmacy is open 24/7." },
  { q: "Do you accept my insurance or government scheme?", a: "We have not published a list of accepted insurers or schemes here. Please call or WhatsApp with your insurer and policy details to confirm before admission." },
  { q: "What payment modes and billing options are available?", a: `Payment modes and billing process: ${PH}.` },
];

export const reviews = []; // PLACEHOLDER: add only real Google reviews { name, rating, text, date }
