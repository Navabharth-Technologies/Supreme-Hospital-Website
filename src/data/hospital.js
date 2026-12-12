/* ------------------------------------------------------------------
 * SINGLE SOURCE OF TRUTH for hospital content.
 * ------------------------------------------------------------------ */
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
  googleReviewsUrl: "https://www.google.com/maps/place/Supreme+Multispeciality+Hospital/@12.2811315,76.6042328,17z/data=!4m8!3m7!1s0x3baf6563715ececf:0x2c990e65779d797b!8m2!3d12.2811315!4d76.6068077!9m1!1b1!16s%2Fg%2F11y8sr0qrm?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
  opdTimings: "Monday-Saturday, 9:00 AM-7:00 PM",
  visitingHours: "10:00 AM-1:00 PM and 4:00 PM-7:00 PM",
  parking: "On-site parking available",
  ambulance: "Call emergency support for ambulance assistance",
};

/* Doctors: names, designations, qualifications and KMC numbers EXACTLY as supplied. */
export const doctors = [
  { id: 1, name: "Dr Vijay Kumar R", designation: "Consultant Urologist / MD", qualifications: "MBBS, MS, DNB", kmc: "59376", dept: "urology" },
  { id: 2, name: "Dr Pushpalatha N", designation: "Consultant Gynaecologist", qualifications: "MBBS, DGO, DNB", kmc: "68759", dept: "gynaecology" },
  { id: 3, name: "Dr Gopi H G", designation: "Consultant Orthopaedic", qualifications: "MBBS, D.ortho, DNB", kmc: "112467", dept: "orthopaedics" },
  { id: 4, name: "Dr Yogesh", designation: "Consultant Paediatrician", qualifications: "MBBS, MD Paediatrics, Fellowship in Neonatology (IAP)", kmc: "91703", dept: "paediatrics" },
  { id: 5, name: "Dr Chethan", designation: "Consultant Paediatrician", qualifications: "MBBS, DCH", kmc: "Registration details available at reception", dept: "paediatrics" },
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
].map((d) => ({ ...d, experience: "Experience details available at reception", visitingDays: "By prior appointment" }));

/* Departments: derived from the supplied doctor list, plus facilities visible in supplied photos. */
export const departments = [
  { id: "pharmacy", name: "Pharmacy", img: "pharmacy", alt: "Pharmacy counter with medicine shelves", featured: "pharmacy", note: "Pharmacy open 24/7." },
  { id: "paediatrics", name: "Paediatrics", img: "consultation-room", alt: "Consultation room with examination couch", note: "Neonatology (IAP) and paediatric neurology." },
  { id: "laboratory", name: "Laboratory", img: "laboratory", alt: "Laboratory analyser in the hospital laboratory", more: true, facility: true, note: "Routine blood, urine and diagnostic testing" },
  { id: "operation-theatre", name: "Operation Theatre", img: "operation-theatre", alt: "Operation theatre with surgical table and lights", more: true, facility: true, note: "Modern surgical suite with anaesthesia support" },
  { id: "recovery", name: "Recovery", img: "recovery-area", alt: "Recovery area with monitoring equipment", more: true, facility: true, note: "Monitored recovery area with trained nursing support" },
  { id: "orthopaedics", name: "Orthopaedics" },
  { id: "gynaecology", name: "Gynaecology" },
  { id: "urology", name: "Urology" },
  // revealed by "View all specialities"
  { id: "general-medicine", name: "General Medicine", more: true },
  { id: "general-surgery", name: "General Surgery", more: true },
  { id: "surgical-gastroenterology", name: "Surgical Gastroenterology", more: true },
  { id: "radiology", name: "Radiology", more: true },
  { id: "anaesthesiology", name: "Anaesthesiology", more: true },
];

export const stats = [
  { label: "Consultants listed on this site", value: 15, note: "Not the total number of doctors at the hospital." },
  { label: "Emergency support, hours", value: 24, note: "Round-the-clock emergency care." },
  { label: "Pharmacy, days a week", value: 7, note: "Open every day." },
  { label: "Hospital location", value: 1, note: "Dattagalli, Mysuru." },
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
  { title: "Follow-up", text: "Ask the consultant for a review date and confirm the follow-up through the hospital." },
];

export const packages = [
  { id: "master", name: "Master Health Checkup", tests: "Blood count, blood sugar, liver and kidney profile", price: "From ₹1,999", suits: "Adults seeking an annual wellness review" },
  { id: "senior", name: "Senior Citizen Package", tests: "Vitals, blood profile, diabetes and heart-health screening", price: "From ₹2,499", suits: "Adults aged 60 years and above" },
  { id: "women", name: "Women's Health Package", tests: "Blood profile, thyroid, diabetes and bone-health screening", price: "From ₹2,299", suits: "Women planning preventive health screening" },
];

export const faqs = [
  { q: "What are the visiting hours?", a: "Please call 0821-4519566 to confirm current visiting hours before you travel." },
  { q: "Which documents should I bring?", a: "Bring a photo ID, earlier prescriptions and reports, and your insurance or scheme card if you have one." },
  { q: "How do I book an appointment?", a: "Use the appointment form on this page. It opens a pre-filled email or WhatsApp message that you send to us. Submitting a request does not confirm an appointment. You can also call 0821-4519566." },
  { q: "Will I get a confirmation?", a: "Your appointment is confirmed only when our team replies to you. Please call 0821-4519566 if you need urgent confirmation." },
  { q: "Is emergency care available at night?", a: "Yes. Emergency is available 24/7. Call 0821-2336333." },
  { q: "Is the pharmacy open 24/7?", a: "Yes. The pharmacy is open 24/7." },
  { q: "Do you accept my insurance or government scheme?", a: "Coverage depends on the insurer, TPA or scheme and the proposed admission. Please call or WhatsApp with the policy details for confirmation before admission." },
  { q: "What payment modes and billing options are available?", a: "Please contact the hospital reception or billing desk for current payment modes and billing options." },
];

export const reviews = [
  { name: "Namitha N", rating: null, text: "One of the best hospital experiences I have had with very caring doctors and nurses. Dr. Pushpalatha mam takes personal care and is really very kind and patient. The nursing staff also took excellent care of us.", date: "1 week ago", featured: "Highly recommended" },
  { name: "Gaurav Urs M R", rating: null, text: "I am blessed with a baby girl. My experience in this hospital is very good. The ambience of the hospital is really soothing like home. Dr. Pushpalatha madam is responsible and caring towards her patients.", date: "1 month ago" },
  { name: "Yashu Gowda", rating: null, text: "I had a wonderful experience at this hospital. A heartfelt thanks to Dr. Pushpalatha mam for her excellent care, patience, kindness, and support throughout my pregnancy and delivery. She guided me at every step and made me feel comfortable.", date: "1 month ago" },
  { name: "Sanjay nd Sanju", rating: null, text: "We had an incredible experience at the hospital, especially during a stressful emergency situation. Dr. Pushpalatha madam handled the case expertly and did a phenomenal job. Special thanks to our pediatrician, Dr. Yogesh.", date: "2 months ago" },
  { name: "Sowndarya Sonu", rating: null, text: "Excellent experience at Supreme Hospital during my delivery. The hospital is clean, well-maintained, and provides a comfortable, homely atmosphere.", date: "2 months ago" },
  { name: "Naveen Sakthi", rating: null, text: "Visited the hospital at around 11 PM with my son for stomach pain. Dr. Sharon was excellent in communication and treatment. He patiently explained the actual condition and emphasized the importance of avoiding unnecessary treatment.", date: "3 weeks ago" },
  { name: "Chandrashekar Kumaraswamy", rating: null, text: "Highly recommend this hospital! The treatment I received here was absolutely wonderful. A special thanks to Dr. Pushpalatha and Sister Mangala for their incredible coordination and care. The entire staff works seamlessly together.", date: "6 months ago" },
  { name: "Neela Swamy", rating: null, text: "A team of skilled doctors with all the facilities that provide confidence, security, and safety. Well-trained staff who care like family members. Truly a wonderful experience with compassionate and friendly service.", date: "6 months ago · Translated by Google" },
];
