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

export const doctorDepartments = [
  { id: "urology-and-andrology", name: "Urology & Andrology" },
  { id: "obg-fertility-medicine", name: "OBG & Fertility Medicine" },
  { id: "paediatrics-neonatology", name: "Paediatrics & Neonatology" },
  { id: "orthopaedics", name: "Orthopaedics" },
  { id: "neurosurgery", name: "Neurosurgery" },
  { id: "neurology", name: "Neurology" },
  { id: "paediatric-neurology", name: "Paediatric Neurology" },
  { id: "plastic-reconstructive-surgery", name: "Plastic & Reconstructive Surgery" },
  { id: "ent", name: "ENT" },
  { id: "general-surgery", name: "General Surgery" },
  { id: "internal-medicine", name: "Internal Medicine" },
  { id: "anaesthesia-critical-care", name: "Anaesthesia & Critical Care" },
  { id: "medical-gastroenterology", name: "Medical Gastroenterology" },
  { id: "surgical-gastroenterology", name: "Surgical Gastroenterology" },
  { id: "radiology", name: "Radiology" },
  { id: "dermatology", name: "Dermatology" },
  { id: "endocrinology", name: "Endocrinology" },
  { id: "emergency-medicine", name: "Emergency Medicine" },
];

export const doctors = [
  { id: 1, name: "DR. VIJAYA KUMAR R", dept: "urology-and-andrology" },
  { id: 2, name: "DR. PUSHPALATHA N", dept: "obg-fertility-medicine" },
  { id: 3, name: "DR. AISHWARYA MN", dept: "obg-fertility-medicine" },
  { id: 4, name: "DR. YOGESH R", dept: "paediatrics-neonatology" },
  { id: 5, name: "DR. JAGADEESH", dept: "paediatrics-neonatology" },
  { id: 6, name: "DR. SMITHA M", dept: "paediatrics-neonatology" },
  { id: 7, name: "DR. CHETHAN", dept: "paediatrics-neonatology" },
  { id: 8, name: "DR. GOPI H G", dept: "orthopaedics" },
  { id: 9, name: "DR. ARJUN A", dept: "orthopaedics" },
  { id: 10, name: "DR. HARSHA HULIYAPPA", dept: "neurosurgery" },
  { id: 11, name: "DR. VINAYAK KADLIMATTI", dept: "neurosurgery" },
  { id: 12, name: "DR. MANASA C", dept: "paediatric-neurology" },
  { id: 13, name: "DR. ABHILASH", dept: "plastic-reconstructive-surgery" },
  { id: 14, name: "DR. DEEPAK NAIK P", dept: "general-surgery" },
  { id: 15, name: "DR. GIRIDHARAN B R", dept: "general-surgery" },
  { id: 16, name: "DR. GIRIDHAR M", dept: "general-surgery" },
  { id: 17, name: "DR. HEMANTH KUMAR H R", dept: "internal-medicine" },
  { id: 18, name: "DR. DEEPAK B", dept: "internal-medicine" },
  { id: 19, name: "DR. SHIRISH ADHIKARI", dept: "anaesthesia-critical-care" },
  { id: 20, name: "DR. SWATHI S", dept: "anaesthesia-critical-care" },
  { id: 21, name: "DR. DILIP D K", dept: "surgical-gastroenterology" },
  { id: 22, name: "DR. CHETHAN HOLEPPAGOL", dept: "radiology" },
  { id: 23, name: "DR SHIVALI V KAMATH", dept: "radiology", qualifications: "mbbs, md, dnb" },
  { id: 24, name: "DR. NIBIN VARGHESE", dept: "emergency-medicine" },
];

const departmentImages = {
  "paediatrics-neonatology": {
    img: "consultation-room",
    alt: "Consultation room with examination couch",
  },
};

export const departments = [
  ...doctorDepartments.map((department, index) => ({
    ...department,
    ...departmentImages[department.id],
    more: index >= 8,
  })),
  { id: "pharmacy", name: "Pharmacy", img: "pharmacy", alt: "Pharmacy counter with medicine shelves", featured: "pharmacy", note: "Pharmacy open 24/7." },
  { id: "laboratory", name: "Laboratory", img: "laboratory", alt: "Laboratory analyser in the hospital laboratory", more: true, facility: true, note: "Routine blood, urine and diagnostic testing" },
  { id: "operation-theatre", name: "Operation Theatre", img: "operation-theatre", alt: "Operation theatre with surgical table and lights", more: true, facility: true, note: "Modern surgical suite with anaesthesia support" },
  { id: "recovery", name: "Recovery", img: "recovery-area", alt: "Recovery area with monitoring equipment", more: true, facility: true, note: "Monitored recovery area with trained nursing support" },
];

export const stats = [
  { label: "Consultants listed on this site", value: 24, note: "Not the total number of doctors at the hospital." },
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
