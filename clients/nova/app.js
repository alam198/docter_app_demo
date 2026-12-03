/* =====================================================================
   CLIENT: Nova Aesthetic Clinic (Kurla, Mumbai): skin, hair, laser & aesthetic clinic app
   Info (services, doctors, logo) taken from https://www.novaaestheticclinics.com/
   Same screens and design as the CareClinic demo. Two roles share the same data:
     PATIENT  → browse services, book / reschedule / cancel, treatments, records, prescriptions
     ADMIN    → manages doctors, patients, bookings, services, courses and payments
   Prices and the sample doctors marked "sample" are demo values: replace them with the clinic's real ones.
   ===================================================================== */

const LOGO = "clients/nova/logo.png";
const CLINIC = { area: "Kurla, Mumbai", phone: "+91 96199 31500", phone2: "+91 81696 95484", web: "novaaestheticclinics.com" };

/* ---------------- demo data (edit freely) ---------------- */
/* groups = which service categories the doctor handles (used by the speciality filter) */
const DOCTORS = [
  { id: "d1", name: "Dr. Naaz Khan",          spec: "Cosmetologist & Trichologist", group: "skin", groups: ["skin", "hair", "facial", "weight"],
    exp: 10, rating: 4.9, patients: "2k", fee: 500, emoji: "👩‍⚕️", bg: "#FCE7F3",
    about: "BHMS, MBA-CHS. Cosmetologist, trichologist and VLCC-certified obesity management expert for skin, hair and weight care." },
  { id: "d2", name: "Dr. Ankita Jawanjal",    spec: "Plastic & Cosmetic Surgeon", group: "aesthetic", groups: ["aesthetic", "surgery"],
    exp: 9, rating: 4.9, patients: "1.2k", fee: 1000, emoji: "👩‍⚕️", bg: "#EDE9FE",
    about: "Natural, youthful results with minimal downtime: Botox, fillers, thread lifts and cosmetic surgery." },
  { id: "d3", name: "Dr. Aasim Farooqui",     spec: "Laparoscopic & Weight Surgeon", group: "surgery", groups: ["surgery", "weight"],
    exp: 12, rating: 4.8, patients: "1k", fee: 800, emoji: "👨‍⚕️", bg: "#E0F2FE",
    about: "Laparoscopic procedures, surgical weight loss and abdominal surgery such as tummy tuck." },
  { id: "d4", name: "Dr. Bhavika Pol Vhatkar", spec: "Oral & Maxillofacial Radiologist", group: "dental", groups: ["dental"],
    exp: 11, rating: 4.8, patients: "900", fee: 500, emoji: "👩‍⚕️", bg: "#CCFBF1",
    about: "11+ years in oral medicine, dental imaging and oral cancer screening. Faculty at D.Y. Patil School of Dentistry." },
  { id: "d5", name: "Dr. Sana Shaikh",        spec: "Laser & Skin Specialist (sample)", group: "laser", groups: ["laser", "skin", "facial"],
    exp: 8, rating: 4.8, patients: "1.5k", fee: 600, emoji: "👩‍⚕️", bg: "#FEF3C7",
    about: "Laser hair reduction, pigmentation, tattoo and birthmark removal, carbon and photo facials." },
  { id: "d6", name: "Dr. Imran Patel",        spec: "Physiotherapist (sample)", group: "physio", groups: ["physio"],
    exp: 10, rating: 4.9, patients: "1.1k", fee: 700, emoji: "👨‍⚕️", bg: "#DCFCE7",
    about: "Italy-certified manual therapy and Dubai-certified neurokinetic therapy for pain, joints and rehab." },
  { id: "d7", name: "Dr. Farhana Ansari",     spec: "Homeopath (sample)", group: "homeo", groups: ["homeo"],
    exp: 14, rating: 4.7, patients: "800", fee: 400, emoji: "👩‍⚕️", bg: "#E0F2FE",
    about: "Homeopathic care for children's illnesses, PCOD, infertility and thyroid disorders." },
];

/* service categories, as on the Nova website menu: [id, icon, label] */
const SERVICE_CATS = [["skin", "✨", "Skin care"], ["hair", "💇", "Hair"], ["facial", "💆", "Facials"], ["laser", "⚡", "Laser"],
                      ["weight", "⚖️", "Weight"], ["aesthetic", "💉", "Specialist"], ["surgery", "🏥", "Surgery"],
                      ["dental", "🦷", "Dental"], ["physio", "🦴", "Physio"], ["homeo", "🌿", "Homeopathy"]];
/* services from novaaestheticclinics.com. mins = session length, price = demo price (₹) */
const S = (id, cat, did, name, mins, price, desc) => ({ id, cat, did, name, mins, price, desc, active: true });
const SERVICES = [
  S("s1",  "hair", "d1", "Anti-Dandruff Scalp Treatment", 90, 1500, "Say goodbye to flakes, itch and embarrassment."),
  S("s2",  "hair", "d1", "Hair Loss Treatment",           90, 2000, "Stop hair fall, start hair growth and restore your confidence."),
  S("s3",  "hair", "d1", "Hair PRP Treatment",            90, 6000, "Activate natural hair growth with platelet-rich plasma therapy."),
  S("s4",  "hair", "d1", "Hair Transplantation",          60, 0,    "Natural-looking, permanent hair restoration with advanced techniques. Free consultation."),
  S("s5",  "hair", "d1", "GFC Hair Treatment",            60, 7000, "Natural hair revival, stronger roots and visible regrowth."),
  S("s6",  "skin", "d1", "Acne / Pimples Treatment",      45, 1500, "Targeted acne treatments that heal, soothe and restore clear skin."),
  S("s7",  "skin", "d5", "Pigmentation Treatment",        60, 2500, "Even out your skin tone with advanced pigmentation correction."),
  S("s8",  "skin", "d5", "Acne Scars Treatment",          60, 3500, "Smooth out old scars for clearer, healthier skin."),
  S("s9",  "skin", "d5", "Mole / Wart Removal",           60, 2000, "Safely remove unwanted moles and warts."),
  S("s10", "skin", "d2", "Anti-Aging Treatment",          60, 5000, "Reduce wrinkles, fine lines and sagging without surgery."),
  S("s11", "skin", "d1", "PRP Face Rejuvenation",         60, 5000, "Signature PRP treatment that restores your skin's natural glow."),
  S("s12", "skin", "d2", "Double Chin Reduction",         60, 8000, "Sculpt your jawline and reduce stubborn chin fat."),
  S("s13", "skin", "d1", "Fungal Infection Treatment",    60, 1000, "Clear the itch and restore healthy skin with antifungal care."),
  S("s14", "skin", "d1", "Glutathione IV Drip Therapy",   60, 4000, "Skin brightening and detox through an IV drip."),
  S("s15", "skin", "d5", "Chemical Peel",                 60, 2500, "Smoother, brighter, younger-looking skin."),
  S("s16", "laser", "d5", "Laser Pigmentation Removal",   90, 4000, "Clear, even skin tone with advanced laser therapy."),
  S("s17", "laser", "d5", "Laser Hair Reduction",         90, 3000, "Smooth skin with long-lasting laser hair removal."),
  S("s18", "laser", "d5", "Birthmark Removal",            90, 5000, "Safe and effective laser birthmark removal."),
  S("s19", "laser", "d5", "Laser Tattoo Removal",         90, 4000, "Undo the ink with laser precision."),
  S("s20", "laser", "d5", "Laser Skin Rejuvenation",      90, 4500, "Revive your skin's natural glow with laser anti-aging."),
  S("s21", "weight", "d1", "Slimmers / DHT Therapy",      90, 2500, "Targeted weight loss and hormonal balance."),
  S("s22", "weight", "d1", "Customized Diet Plan",        90, 1500, "Personal nutrition plan for your lifestyle and goals."),
  S("s23", "weight", "d1", "Body Fat Analysis",           90, 800,  "Understand your body with a detailed fat analysis."),
  S("s24", "weight", "d1", "U-Lipo Body Contouring",      90, 3500, "Non-surgical fat reduction and inch loss."),
  S("s25", "facial", "d1", "Anti-Aging Medi Facial",      90, 3000, "Science-backed skin rejuvenation facial."),
  S("s26", "facial", "d1", "Anti-Pigment Medi Facial",    90, 3000, "Fade dark spots and even out skin tone."),
  S("s27", "facial", "d1", "Baby Doll Facial",            90, 3500, "Reveal a youthful glow."),
  S("s28", "facial", "d1", "Anti-Acne Medi Facial",       90, 2500, "Fight acne at its root."),
  S("s29", "facial", "d1", "Brightening Medi Facial",     90, 2500, "Brighter, radiant skin."),
  S("s30", "facial", "d5", "Carbon Peel Laser Facial",    90, 4000, "Clears pores, smooths skin and brightens complexion."),
  S("s31", "facial", "d5", "Hollywood Facial",            90, 4500, "Laser-powered carbon facial for a star glow."),
  S("s32", "facial", "d5", "Laser Photo Facial",          90, 4000, "Camera-ready skin with laser photo facial."),
  S("s33", "facial", "d1", "Vampire Facial",              90, 6000, "Restore skin vitality with your own plasma."),
  S("s34", "facial", "d1", "Hydra Facial",                60, 3500, "Deep cleansing, hydration and instant glow."),
  S("s35", "facial", "d1", "Korean Glass-Skin Facial",    60, 4000, "Glass-skin effect with deep hydration."),
  S("s36", "aesthetic", "d2", "Thread Lifting",           90, 25000, "Non-surgical instant face lift and contouring."),
  S("s37", "aesthetic", "d2", "Subcision for Acne Scars", 90, 6000,  "Expert-led treatment for deep acne scars."),
  S("s38", "aesthetic", "d2", "Botox & Fillers",          90, 15000, "Wrinkle reduction and facial enhancement."),
  S("s39", "aesthetic", "d2", "Dermal Fillers",           90, 18000, "Natural volume and contouring."),
  S("s40", "surgery", "d3", "Abdominoplasty (Tummy Tuck)", 120, 0, "Sculpt and tighten the abdomen. Consultation first."),
  S("s41", "surgery", "d3", "Weight Management Surgery",   120, 0, "Surgical help for healthy, lasting weight loss. Consultation first."),
  S("s42", "dental", "d4", "Root Canal Treatment",        90, 5000, "Pain-free endodontics."),
  S("s43", "dental", "d4", "Scaling & Polishing",         90, 1200, "Clean smile, healthy gums."),
  S("s44", "dental", "d4", "Cosmetic Dentistry",          90, 0,    "Smile makeovers. Free consultation."),
  S("s45", "dental", "d4", "Invisible Aligners",          90, 0,    "Straighten teeth discreetly. Free consultation."),
  S("s46", "dental", "d4", "Fixed Braces",                90, 0,    "Perfectly aligned smile with fixed orthodontics."),
  S("s47", "dental", "d4", "Oral Cancer Screening",       90, 800,  "Early detection saves lives."),
  S("s48", "dental", "d4", "Dental X-Ray",                90, 600,  "Fast, accurate dental diagnosis."),
  S("s49", "physio", "d6", "Back, Neck & Joint Pain",     90, 1000, "Musculoskeletal pain management."),
  S("s50", "physio", "d6", "Manual Therapy",              90, 1200, "Italy-certified techniques to relieve pain and restore movement."),
  S("s51", "physio", "d6", "Neurokinetic Therapy",        90, 1500, "Correct muscle imbalance and pain (Dubai certified)."),
  S("s52", "physio", "d6", "Frozen Shoulder Therapy",     90, 1000, "Restore mobility and move pain-free."),
  S("s53", "physio", "d6", "Post-Injury Rehabilitation",  90, 1000, "Recover strength after an injury."),
  S("s54", "physio", "d6", "Stroke & Neuro Rehab",        90, 1500, "Regain mobility and independence."),
  S("s55", "homeo", "d7", "Children's Diseases",          30, 500,  "Gentle homeopathic care for children."),
  S("s56", "homeo", "d7", "PCOD & Infertility",           30, 700,  "Homeopathic care for female disorders."),
  S("s57", "homeo", "d7", "Thyroid Disorders",            30, 600,  "Homeopathic thyroid treatment."),
];

const PATIENTS = [
  { id: "p1", name: "Rohan Gupta",  age: 34, gender: "Male",   phone: "+91 98200 11223", blood: "B+",  allergies: "Penicillin",  conditions: "Hair thinning",
    history: [{ d: -30, reason: "Hair loss consultation", note: "Early thinning at the crown. PRP course advised." }, { d: -120, reason: "Acne scars", note: "Chemical peel done. Use sunscreen daily." }] },
  { id: "p2", name: "Anjali Desai", age: 28, gender: "Female", phone: "+91 98670 44556", blood: "O+",  allergies: "None",        conditions: "Pigmentation (melasma)",
    history: [{ d: -14, reason: "Pigmentation review", note: "Melasma improving. Continue laser toning monthly." }] },
  { id: "p3", name: "Vikram Singh", age: 52, gender: "Male",   phone: "+91 99870 77889", blood: "A+",  allergies: "Dust",        conditions: "Overweight, type 2 diabetes",
    history: [{ d: -7, reason: "Weight management", note: "Weight 92 kg. Diet plan started, review in 2 weeks." }] },
  { id: "p4", name: "Meera Iyer",   age: 45, gender: "Female", phone: "+91 98190 22334", blood: "AB+", allergies: "None",        conditions: "Fine lines",
    history: [{ d: -60, reason: "Anti-aging consultation", note: "Botox for forehead lines planned." }] },
  { id: "p5", name: "Sameer Khan",  age: 41, gender: "Male",   phone: "+91 98330 55667", blood: "O-",  allergies: "Sulfa drugs", conditions: "Frozen shoulder",
    history: [{ d: -45, reason: "Shoulder pain", note: "Frozen shoulder. 3-month physio plan." }] },
  { id: "p6", name: "Aisha Shaikh", age: 24, gender: "Female", phone: "+91 98210 66778", blood: "B+",  allergies: "None",        conditions: "None",
    history: [{ d: -40, reason: "Hydra Facial", note: "Skin hydrated. Repeat monthly." }] },
];

/* demo app logins: username = first name, password = firstname@123 (e.g. rohan / rohan@123) */
PATIENTS.forEach(p => { p.user = p.name.split(" ")[0].toLowerCase(); p.pass = p.user + "@123"; });

const APPOINTMENTS = [
  { id: "a1", pid: "p2", did: "d5", d: 0,   time: "10:00", type: "Clinic", reason: "Laser Pigmentation Removal", sid: "s16", status: "confirmed" },
  { id: "a2", pid: "p3", did: "d1", d: 0,   time: "11:30", type: "Video",  reason: "Customized Diet Plan",       sid: "s22", status: "confirmed" },
  { id: "a3", pid: "p5", did: "d6", d: 0,   time: "16:00", type: "Clinic", reason: "Frozen Shoulder Therapy",    sid: "s52", status: "confirmed" },
  { id: "a4", pid: "p4", did: "d2", d: 1,   time: "11:00", type: "Clinic", reason: "Botox & Fillers",            sid: "s38", status: "pending" },
  { id: "a5", pid: "p1", did: "d1", d: 2,   time: "17:00", type: "Clinic", reason: "Hair PRP Treatment · Session 3", sid: "s3", status: "confirmed", eid: "e1" },
  { id: "a6", pid: "p3", did: "d1", d: -7,  time: "11:00", type: "Clinic", reason: "Body Fat Analysis",          sid: "s23", status: "completed" },
  { id: "a7", pid: "p1", did: "d4", d: -20, time: "18:00", type: "Clinic", reason: "Scaling & Polishing",        sid: "s43", status: "completed" },
  { id: "a8", pid: "p2", did: "d1", d: 3,   time: "12:00", type: "Clinic", reason: "Hydra Facial",               sid: "s34", status: "pending" },
  { id: "a9", pid: "p4", did: "d4", d: 0,   time: "10:30", type: "Clinic", reason: "Root Canal Treatment",       sid: "s42", status: "confirmed" },
  { id: "b1", pid: "p3", did: "d3", d: 2,   time: "16:30", type: "Clinic", reason: "Weight Management Surgery",  sid: "s41", status: "pending" },
  { id: "b2", pid: "p6", did: "d5", d: 0,   time: "12:00", type: "Clinic", reason: "Laser Hair Reduction · Session 2", sid: "s17", status: "confirmed", eid: "e5" },
  { id: "b3", pid: "p6", did: "d1", d: -40, time: "11:00", type: "Clinic", reason: "Hydra Facial",               sid: "s34", status: "completed" },
  { id: "b4", pid: "p5", did: "d6", d: -3,  time: "17:30", type: "Clinic", reason: "Manual Therapy",             sid: "s50", status: "completed" },
  { id: "b5", pid: "p2", did: "d7", d: 1,   time: "09:30", type: "Video",  reason: "PCOD & Infertility",         sid: "s56", status: "pending" },
];
const SPECIALITIES = [["Cosmetologist", "skin"], ["Trichologist", "hair"], ["Laser specialist", "laser"], ["Aesthetic / Cosmetic surgeon", "aesthetic"],
                      ["Weight management", "weight"], ["General surgeon", "surgery"], ["Dentist", "dental"], ["Physiotherapist", "physio"],
                      ["Homeopath", "homeo"], ["Dietitian", "weight"]];
const AVATAR_BG = ["#CCFBF1", "#E0F2FE", "#FCE7F3", "#FEF3C7", "#EDE9FE", "#DCFCE7"];

/* ---------------- treatment courses (multi-month programs) ----------------
   months × perMonth = total sessions. price = full course fee.
   An enrollment = one patient on one course, with sessions done and payments made. */
const COURSES = [
  { id: "c1", name: "Hair Regrowth (PRP)",     emoji: "💇", did: "d1", months: 6,  perMonth: 1, price: 30000,
    desc: "Monthly PRP scalp sessions with hair-fall check and progress photos." },
  { id: "c2", name: "GFC Hair Program",        emoji: "🌱", did: "d1", months: 4,  perMonth: 1, price: 24000,
    desc: "4 GFC sessions, one a month, for stronger roots and visible regrowth." },
  { id: "c3", name: "Laser Hair Reduction",    emoji: "⚡", did: "d5", months: 8,  perMonth: 1, price: 20000,
    desc: "8 laser sessions, one a month, for long-lasting smooth skin." },
  { id: "c4", name: "Pigmentation Laser",      emoji: "🔆", did: "d5", months: 4,  perMonth: 1, price: 14000,
    desc: "Monthly laser toning for dark spots, melasma and uneven skin tone." },
  { id: "c5", name: "Hydra Facial Glow",       emoji: "💧", did: "d1", months: 3,  perMonth: 2, price: 18000,
    desc: "Hydra Facial every two weeks for fresh, glowing skin." },
  { id: "c6", name: "Weight Loss Program",     emoji: "⚖️", did: "d1", months: 3,  perMonth: 4, price: 25000,
    desc: "Weekly DHT / U-Lipo sessions with a custom diet plan and body fat analysis." },
  { id: "c7", name: "Anti-Aging Plan",         emoji: "🌸", did: "d2", months: 6,  perMonth: 1, price: 45000,
    desc: "Botox, fillers and skin boosters reviewed every month." },
  { id: "c8", name: "Physio Rehab Plan",       emoji: "🦴", did: "d6", months: 3,  perMonth: 4, price: 15000,
    desc: "Weekly manual / neurokinetic therapy for pain and mobility." },
  { id: "c9", name: "Invisible Aligners",      emoji: "🦷", did: "d4", months: 12, perMonth: 1, price: 90000,
    desc: "Custom clear aligners with a monthly check-up." },
];
const ENROLLMENTS = [
  { id: "e1", pid: "p1", cid: "c1", start: -60,  done: 2, price: 30000, plan: "monthly", status: "active",
    payments: [{ d: -60, amount: 5000, mode: "UPI" }, { d: -30, amount: 5000, mode: "UPI" }] },
  { id: "e2", pid: "p5", cid: "c8", start: -30,  done: 4, price: 15000, plan: "full",    status: "active",
    payments: [{ d: -30, amount: 15000, mode: "Card" }] },
  { id: "e3", pid: "p4", cid: "c7", start: -60,  done: 2, price: 45000, plan: "monthly", status: "active",
    payments: [{ d: -60, amount: 7500, mode: "Card" }, { d: -30, amount: 7500, mode: "UPI" }] },
  { id: "e4", pid: "p3", cid: "c6", start: -21,  done: 3, price: 25000, plan: "monthly", status: "active",
    payments: [{ d: -21, amount: 8000, mode: "Cash" }] },
  { id: "e5", pid: "p6", cid: "c3", start: -30,  done: 1, price: 20000, plan: "monthly", status: "active",
    payments: [{ d: -30, amount: 2500, mode: "UPI" }] },
  { id: "e6", pid: "p2", cid: "c4", start: -45,  done: 2, price: 14000, plan: "monthly", status: "active",
    payments: [{ d: -45, amount: 3500, mode: "UPI" }, { d: -15, amount: 3500, mode: "UPI" }] },
];

const SLOTS = ["10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "16:00", "16:30", "17:00", "17:30", "18:00", "18:30"];
/* prescriptions: when = morning-noon-night (1-0-1 = morning and night) */
const PRESCRIPTIONS = [
  { id: "rx1", pid: "p1", did: "d1", d: -30, diagnosis: "Hair thinning (androgenetic alopecia)", advice: "Gentle shampoo. Avoid hair dryer heat. PRP session every month.",
    meds: [{ name: "Minoxidil 5% solution", dose: "1 ml",     when: "1-0-1", days: 90, note: "On the scalp" },
           { name: "Biotin 10 mg",          dose: "1 tablet", when: "1-0-0", days: 90, note: "After breakfast" }] },
  { id: "rx2", pid: "p1", did: "d1", d: -120, diagnosis: "Acne scars", advice: "Do not pick pimples. Use sunscreen every day.",
    meds: [{ name: "Adapalene 0.1% gel", dose: "Thin layer", when: "0-0-1", days: 60, note: "On the face at night" },
           { name: "Sunscreen SPF 50",   dose: "Apply",      when: "1-1-0", days: 90, note: "Every 3 hours outdoors" }] },
  { id: "rx3", pid: "p2", did: "d5", d: -14, diagnosis: "Melasma", advice: "Strict sun protection. Laser toning monthly.",
    meds: [{ name: "Tranexamic acid cream", dose: "Thin layer", when: "0-0-1", days: 60, note: "On dark patches" },
           { name: "Sunscreen SPF 50",      dose: "Apply",      when: "1-1-0", days: 90, note: "" }] },
  { id: "rx4", pid: "p3", did: "d1", d: -7, diagnosis: "Weight management", advice: "Follow the diet plan. Walk 45 minutes daily.",
    meds: [{ name: "Metformin 500 mg", dose: "1 tablet", when: "1-0-1", days: 90, note: "After meals" }] },
];
/* medical records: lab reports, scans, analysis… items = [test, value, "high" | "low" | ""] */
const RECORDS = [
  { id: "r1", pid: "p1", d: -31, type: "Hair analysis", icon: "💇", title: "Scalp & hair density analysis", status: "review",
    items: [["Hair density (crown)", "Low", "low"], ["Scalp health", "Mild dandruff", ""], ["Grade", "Norwood 2", ""]],
    note: "Early thinning. PRP course started." },
  { id: "r2", pid: "p1", d: -32, type: "Blood test", icon: "🩸", title: "Vitamin D & B12", status: "review",
    items: [["Vitamin D", "18 ng/mL", "low"], ["Vitamin B12", "310 pg/mL", ""]], note: "Vitamin D supplement advised." },
  { id: "r3", pid: "p3", d: -8, type: "Body analysis", icon: "⚖️", title: "Body fat analysis", status: "review",
    items: [["Weight", "92 kg", "high"], ["Body fat", "31 %", "high"], ["BMI", "30.1", "high"]], note: "Target: lose 8 kg in 3 months." },
  { id: "r4", pid: "p2", d: -10, type: "Skin analysis", icon: "✨", title: "Skin analysis", status: "normal",
    items: [["Pigmentation", "Improving", ""], ["Hydration", "Good", ""]], note: "Melasma 30% lighter after 2 sessions." },
];
const REC_TYPES = [["Skin analysis", "✨"], ["Hair analysis", "💇"], ["Body analysis", "⚖️"], ["Blood test", "🩸"], ["X-ray", "🦷"], ["Other", "📄"]];
const TIMES = ["1-0-0", "0-0-1", "1-0-1", "1-1-1"];

/* notifications go to ONE patient (pid); the patient only sees their own after logging in */
const NOTIFS = [
  { id: "n1", pid: "p1", icon: "✅", title: "Appointment confirmed", text: "Dr. Naaz Khan confirmed your Hair PRP session.", d: -2, read: true },
  { id: "n2", pid: "p1", icon: "💳", title: "Payment received", text: "₹5,000 received for Hair Regrowth (PRP). Thank you!", d: -30, read: true },
  { id: "n3", pid: "p2", icon: "✅", title: "Appointment confirmed", text: "Your laser session with Dr. Sana Shaikh is confirmed.", d: -1, read: true },
];
/* =====================================================================
   helpers + screen renderers (R[screenId] runs each time it opens)
   ===================================================================== */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const dayDate = d => { const x = new Date(); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() + d); return x; };
const dayLabel = d => d === 0 ? "Today" : d === 1 ? "Tomorrow" : d === -1 ? "Yesterday"
  : dayDate(d).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
const initials = n => n.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
const doctor = (api, id) => api.state.doctors.find(d => d.id === id);
const patient = (api, id) => api.state.patients.find(p => p.id === id);
const appt = (api, id) => api.state.appts.find(a => a.id === id);
const sortAppts = list => list.sort((a, b) => a.d - b.d || a.time.localeCompare(b.time));
function notify(api, pid, icon, title, text, go) {
  api.state.notifs.unshift({ id: "n" + Date.now() + Math.random(), pid, icon, title, text, d: 0, read: false, go });
  updateBell(api);
}
function updateBell(api) {
  const n = api.state.me ? api.state.notifs.filter(x => x.pid === api.state.me && !x.read).length : 0;
  const b = document.getElementById("pBell"); if (b) { b.textContent = n; b.style.display = n ? "" : "none"; }
}
function setStatus(api, id, st) { const a = appt(api, id); a.status = st; updateBadge(api); return a; }
const isPending = a => a.status === "pending" && a.d >= 0;
const money = n => "₹" + n.toLocaleString("en-IN");
function updateBadge(api) {
  api.setBadge("a-appts", api.state.appts.filter(isPending).length);
  api.setBadge("a-courses", api.state.enrolls.filter(e => e.status === "requested").length);
}
/* course helpers */
const course = (api, id) => api.state.courses.find(c => c.id === id);
const enrollment = (api, id) => api.state.enrolls.find(e => e.id === id);
const totalSessions = c => c.months * c.perMonth;
const paidOf = e => e.payments.reduce((sum, x) => sum + x.amount, 0);
const dueOf = e => Math.max(0, e.price - paidOf(e));
const installment = (api, e) => Math.min(dueOf(e), Math.round(e.price / course(api, e.cid).months));
const nextSession = (api, e) => sortAppts(api.state.appts.filter(a => a.eid === e.id && a.d >= 0 && ["pending", "confirmed"].includes(a.status)))[0];
const perMonthText = c => c.perMonth === 1 ? "1 visit / month" : `${c.perMonth} visits / month`;
const bar = (pct, cls = "") => `<div class="bar ${cls}"><i style="width:${Math.min(100, pct)}%"></i></div>`;

/* one course card; who = "patient" (my course) or "admin" (shows the patient name) */
function enrollCard(api, e, who) {
  const c = course(api, e.cid), p = patient(api, e.pid), total = totalSessions(c), paid = paidOf(e);
  const asAdmin = who !== "patient";                 // "admin" = list of patients, "admin-patient" = inside a patient page
  const title = who === "admin" ? esc(p.name) : esc(c.name);
  const sub = who === "admin" ? `${c.emoji} ${esc(c.name)}` : `${esc(doctor(api, c.did).name)} · ${c.months} months`;
  const actions = asAdmin && e.status === "requested"
    ? `<div class="acts" style="padding:12px 0 0"><button class="act-no" data-action="declineEnroll" data-id="${e.id}">Decline</button><button class="act-ok" data-action="approveEnroll" data-id="${e.id}">Approve</button></div>` : "";
  return `<div class="course-card" data-action="${asAdmin ? "openEnroll" : "openMyCourse"}" data-id="${e.id}">
    <div class="row" style="justify-content:flex-start"><div class="c-ic">${c.emoji}</div>
      <div class="mid"><b>${title}</b><div class="muted" style="font-size:12.5px">${sub}</div></div>${status(e.status)}</div>
    ${e.status === "requested" ? `<div class="muted" style="font-size:12.5px;margin-top:10px">Course fee ${money(e.price)} · ${total} sessions · waiting for clinic approval</div>` : `
    <div class="prog"><div class="row"><span>Sessions</span><b>${e.done} / ${total}</b></div>${bar(e.done / total * 100)}</div>
    <div class="prog"><div class="row"><span>Paid</span><b>${money(paid)} <span class="muted">of ${money(e.price)}</span></b></div>${bar(paid / e.price * 100, "pay")}</div>`}
    ${actions}</div>`;
}

/* book the next session of a course: same booking screen, doctor + reason filled in */
function startCourseBooking(api, eid, admin) {
  const e = enrollment(api, eid), c = course(api, e.cid), d = doctor(api, c.did);
  if (!d.active) return api.toast(`${d.name} is on leave right now`);
  api.state.book = { did: c.did, d: 0, time: null, type: "Clinic", reschedId: null, pid: e.pid, admin, eid: e.id };
  api.$("#bookReason").value = `${c.name} · Session ${e.done + 1}`;
  api.$$('[data-select="vtype"]').forEach((b, i) => b.classList.toggle("on", i === 0));
  api.go("p-book");
}

const acceptBtns = a => `<div class="acts"><button class="act-no" data-action="decline" data-id="${a.id}">Decline</button><button class="act-ok" data-action="accept" data-id="${a.id}">Accept</button></div>`;

const dateBox = d => { const x = dayDate(d);
  return `<div class="date-box"><b>${x.getDate()}</b><small>${x.toLocaleDateString("en-IN", { month: "short" })}</small></div>`; };
const status = s => `<span class="st st-${s}">${s}</span>`;
const byNewest = (a, b) => b.d - a.d;
const service = (api, id) => api.state.services.find(x => x.id === id);
const catOf = id => SERVICE_CATS.find(c => c[0] === id) || ["", "✨", ""];
const mins = m => m >= 60 ? `${Math.floor(m / 60)} hr${m % 60 ? " " + (m % 60) + " min" : ""}` : `${m} min`;
const priceText = n => n ? money(n) : "Free consult";
const svcRow = (x, admin) => `<button class="mr-row${x.active ? "" : " off"}" data-action="${admin ? "editService" : "openService"}" data-id="${x.id}">
  <div class="mr-ic">${catOf(x.cat)[1]}</div>
  <div class="mid"><b>${esc(x.name)}</b><small>${mins(x.mins)} · ${priceText(x.price)}${admin ? " · " + catOf(x.cat)[2] : ""}</small></div>
  ${admin ? (x.active ? status("active") : `<span class="st st-cancelled">hidden</span>`) : `<span class="chev">›</span>`}</button>`;
function newLogin(api, name) {                       // unique username + simple demo password for a new patient
  const base = (name.split(" ")[0] || "patient").toLowerCase().replace(/[^a-z0-9]/g, "") || "patient";
  let user = base, i = 2;
  while (api.state.patients.some(p => p.user === user)) user = base + i++;
  return { user, pass: base + "@" + (100 + Math.floor(Math.random() * 900)) };
}
const whenText = w => w.split("-").map((x, i) => x === "1" ? ["Morning", "Noon", "Night"][i] : null).filter(Boolean).join(" · ");
const rxActive = rx => rx.d + Math.max(...rx.meds.map(m => m.days)) >= 0;
const rxRow = (api, rx) => `<button class="mr-row" data-action="openRx" data-id="${rx.id}"><div class="mr-ic">💊</div>
  <div class="mid"><b>${esc(rx.diagnosis)}</b><small>${esc(doctor(api, rx.did).name)} · ${dayLabel(rx.d)} · ${rx.meds.length} medicine${rx.meds.length > 1 ? "s" : ""}</small></div>
  ${rxActive(rx) ? status("active") : `<span class="chev">›</span>`}</button>`;
const recRow = r => `<button class="mr-row" data-action="openRec" data-id="${r.id}"><div class="mr-ic">${r.icon}</div>
  <div class="mid"><b>${esc(r.title)}</b><small>${esc(r.type)} · ${dayLabel(r.d)}${r.file ? " · 📎 file" : ""}</small></div>${status(r.status)}</button>`;

/* one appointment row; who = "patient" shows the doctor (patient app),
   "doctor" shows the patient (inside a doctor's page), "admin" shows the patient + which doctor */
function apptRow(api, a, who) {
  const other = who === "patient" ? doctor(api, a.did).name : patient(api, a.pid).name;
  const tag = who === "patient" ? `div class="appt"` : `button class="appt" data-action="openAppt" data-id="${a.id}"`;
  const withDoc = who === "admin" ? `<div style="color:var(--brand);font-weight:600">${esc(doctor(api, a.did).name)}</div>` : "";
  return `<${tag}>${dateBox(a.d)}
    <div class="mid"><b>${esc(other)}</b>${withDoc}<div>${a.moved && a.status === "pending" ? "🔁 Rescheduled · " : ""}${esc(a.reason)}</div><div>${dayLabel(a.d)} · ${a.time} · ${a.type === "Video" ? "📹 Video" : "🏥 Clinic"}</div></div>
    ${status(a.status)}</${tag.split(" ")[0]}>`;
}

const R = {
  /* ---------- patient ---------- */
  "p-home"(api) {
    const me = patient(api, api.state.me);
    api.$("#pAv").textContent = initials(me.name); api.$("#pHello").textContent = me.name; updateBell(api);
    const next = sortAppts(api.state.appts.filter(a => a.pid === api.state.me && a.d >= 0 && ["pending", "confirmed"].includes(a.status)))[0];
    if (next) {
      const d = doctor(api, next.did);
      api.$("#pNext").innerHTML = `<button class="next-card" data-go="p-appts">
        <div class="doc"><div class="doc-av">${d.emoji}</div><div style="flex:1"><b>${d.name}</b><br><small>${d.spec}</small></div>${status(next.status)}</div>
        <div class="when"><span>📅 ${dayLabel(next.d)}</span><span>🕘 ${next.time}</span><span>${next.type === "Video" ? "📹 Video" : "🏥 Clinic"}</span></div></button>`;
    } else {
      api.$("#pNext").innerHTML = `<div class="box muted center">No upcoming visits. Book one below 👇</div>`;
    }
    const docs = api.state.doctors.filter(d => d.active && (api.state.spec === "all" || (d.groups || [d.group]).includes(api.state.spec)));   // on-leave doctors are hidden
    const myC = api.state.enrolls.find(e => e.pid === api.state.me && e.status === "active");
    api.$("#pCourse").innerHTML = myC ? (() => { const c = course(api, myC.cid), t = totalSessions(c), due = dueOf(myC);
      return `<div class="sec-title">My treatment</div>
        <button class="course-strip" data-action="openMyCourse" data-id="${myC.id}"><span class="c-ic">${c.emoji}</span>
          <div class="mid"><b>${esc(c.name)}</b><div class="muted" style="font-size:12.5px">${myC.done}/${t} sessions · ${due ? money(due) + " due" : "fully paid"}</div>${bar(myC.done / t * 100)}</div>
          <span class="chev">›</span></button>`; })() : "";
    api.$("#docCount").textContent = docs.length + " available";
    const svcs = api.state.services.filter(x => x.active && (api.state.spec === "all" || x.cat === api.state.spec)).slice(0, 4);
    api.$("#pSvcList").innerHTML = svcs.map(x => svcRow(x)).join("") || `<div class="box muted center">No services in this category</div>`;
    api.$("#docList").innerHTML = docs.map(d => `
      <button class="doc-row" data-action="openDoctor" data-id="${d.id}">
        <div class="doc-av" style="background:${d.bg}">${d.emoji}</div>
        <div class="mid"><b>${esc(d.name)}</b><div class="muted" style="font-size:13px">${d.spec} · ${d.exp} yrs</div><span class="rating">★ ${d.rating}</span></div>
        <span class="fee">₹${d.fee}</span>
      </button>`).join("");
  },
  "p-doctor"(api) {
    const d = doctor(api, api.state.docId);
    api.$("#docFee").textContent = "₹" + d.fee;
    api.$("#docDetail").innerHTML = `
      <div class="doc-hero"><div class="doc-av" style="background:${d.bg}">${d.emoji}</div>
        <h2 class="h2">${esc(d.name)}</h2><p class="muted">${d.spec} · Nova, ${CLINIC.area}</p></div>
      <div class="stat-grid mt">
        <div class="stat center"><b>${d.patients}</b><small>Patients</small></div>
        <div class="stat center"><b>${d.exp}+</b><small>Years exp.</small></div>
        <div class="stat center"><b>${d.rating}</b><small>Rating</small></div>
      </div>
      <div class="sec-title" style="font-size:16px">About</div>
      <p class="muted" style="line-height:1.6">${esc(d.about)}</p>
      <div class="sec-title" style="font-size:16px">Timings</div>
      <div class="box"><div class="kv"><span>Mon – Sat</span><b>9:00 – 12:30</b></div><div class="kv"><span>Evening</span><b>16:00 – 18:30</b></div></div>`;
  },
  "p-book"(api) {
    const b = api.state.book, d = doctor(api, b.did);
    const docCard = `<div class="doc-row" style="margin:0"><div class="doc-av" style="background:${d.bg}">${d.emoji}</div>
      <div class="mid"><b>${esc(d.name)}</b><div class="muted" style="font-size:13px">${d.spec}</div></div><span class="fee">₹${d.fee}</span></div>`;
    api.$("#bookDoc").innerHTML = b.admin      // admin booking: for which patient + pick any available doctor
      ? `<div class="box" style="font-size:14px">👤 Booking for <b>${esc(patient(api, b.pid).name)}</b></div>
         <div class="sec-title" style="font-size:16px">Select doctor</div>
         <div class="pills" style="margin-bottom:12px">${api.state.doctors.filter(x => x.active).map(x =>
           `<button class="pill${x.id === b.did ? " on" : ""}" data-action="pickDoc" data-id="${x.id}">${esc(x.name.replace("Dr. ", "Dr "))}</button>`).join("")}</div>${docCard}`
      : docCard;
    api.$("#bookDays").innerHTML = [0, 1, 2, 3, 4, 5, 6].map(i => { const x = dayDate(i);
      return `<button class="day${b.d === i ? " on" : ""}" data-action="pickDay" data-d="${i}">
        <small>${i === 0 ? "Today" : x.toLocaleDateString("en-IN", { weekday: "short" })}</small><b>${x.getDate()}</b></button>`; }).join("");
    const old = b.reschedId && appt(api, b.reschedId);
    api.$("#bookTitle").textContent = old ? "Reschedule" : b.eid ? "Book course session" : b.admin ? "New booking" : "Book appointment";
    api.$("#bookBtn").textContent = old ? "Confirm New Time" : "Confirm Booking";
    api.$("#bookOld").innerHTML = old ? `<div class="box mt" style="display:flex;gap:10px;align-items:center;font-size:13.5px">
      <span style="font-size:20px">🔁</span><div><span class="muted">Current:</span> <b>${dayLabel(old.d)}, ${old.time}</b><br>
      <span class="muted" style="font-size:12.5px">Pick a new date and time below</span></div></div>` : "";
    const taken = api.state.appts.filter(a => a.did === b.did && a.d === b.d && a.id !== b.reschedId && !["cancelled", "declined"].includes(a.status)).map(a => a.time);
    const now = new Date(), nowHM = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    api.$("#bookSlots").innerHTML = SLOTS.map((t, i) => {
      const off = taken.includes(t) || (b.d === 0 && t <= nowHM) || (i + b.d) % 5 === 3;   // some slots shown as already booked
      return `<button class="slot${off ? " off" : ""}${b.time === t ? " on" : ""}" data-action="pickTime" data-t="${t}">${t}</button>`;
    }).join("");
    api.$("#bookPick").textContent = b.time ? `${dayLabel(b.d)}, ${b.time}` : "Pick a time";
  },
  "p-booked"(api) {
    const a = api.state.lastBooking, d = doctor(api, a.did), moved = !!api.state.book?.reschedId;
    api.$("#bookedTitle").textContent = moved ? "Rescheduled!" : "Request sent!";
    api.$("#bookedText").textContent = moved ? "Your new time is sent to the clinic for confirmation. You'll get a notification."
      : "The clinic will confirm your appointment shortly. You'll get a notification.";
    api.$("#bookedSummary").innerHTML = `
      <div class="kv"><span>Doctor</span><b>${d.name}</b></div>
      <div class="kv"><span>Date</span><b>${dayLabel(a.d)}</b></div>
      <div class="kv"><span>Time</span><b>${a.time}</b></div>
      <div class="kv"><span>Visit</span><b>${a.type === "Video" ? "Video call" : "In clinic"}</b></div>
      <div class="kv"><span>Status</span>${status(a.status)}</div>`;
  },
  "p-appts"(api) {
    const up = api.state.pFilter === "upcoming";
    const list = sortAppts(api.state.appts.filter(a => a.pid === api.state.me &&
      (up ? a.d >= 0 && ["pending", "confirmed"].includes(a.status) : a.d < 0 || ["completed", "cancelled", "declined"].includes(a.status))));
    if (!up) list.reverse();
    api.$("#pApptList").innerHTML = list.length ? list.map(a => `<div class="appt-wrap">${apptRow(api, a, "patient")}
      ${up ? `<div class="acts"><button class="act-no" data-action="cancel" data-id="${a.id}">Cancel</button><button class="act-ok" data-action="pReschedule" data-id="${a.id}">Reschedule</button></div>` : ""}</div>`).join("")
      : `<div class="empty"><div class="big">📅</div><b style="color:var(--app-text)">No ${up ? "upcoming" : "past"} appointments</b>
         ${up ? `<p style="margin:6px 0 20px">Find a doctor and book a visit</p><button class="btn" data-go="p-home">Book Appointment</button>` : ""}</div>`;
  },
  "p-records"(api) {
    const p = patient(api, api.state.me), list = api.state.recs.filter(r => r.pid === p.id).sort(byNewest);
    api.$("#pRecList").innerHTML = `<div class="sec-title" style="font-size:16px;margin-top:0">Reports and scans (${list.length})</div>` +
      (list.length ? list.map(recRow).join("") : `<div class="box muted center">No reports yet</div>`) +
      `<div class="sec-title" style="font-size:16px">Visit notes</div>` +
      (p.history.length ? p.history.map(h => `<div class="box" style="margin-bottom:10px"><b style="font-size:14px">${esc(h.reason)}</b>
        <div class="muted" style="font-size:12px;margin:2px 0 6px">${dayLabel(h.d)}</div><div style="font-size:13.5px">${esc(h.note)}</div></div>`).join("")
        : `<div class="box muted center">No visits yet</div>`);
  },
  "p-rxs"(api) {
    const list = api.state.rxs.filter(r => r.pid === api.state.me).sort(byNewest);
    api.$("#pRxList").innerHTML = list.length ? list.map(rx => rxRow(api, rx)).join("") : `<div class="box muted center">No prescriptions yet</div>`;
  },
  "rx"(api) {
    const rx = api.state.rxs.find(x => x.id === api.state.rxId), d = doctor(api, rx.did), p = patient(api, rx.pid);
    api.$("#rxDetail").innerHTML = `<div class="rx-paper">
      <div class="rx-head"><div><b>{{name}}</b><small>${esc(d.name)} · ${esc(d.spec)}</small></div><span class="rx-sym">℞</span></div>
      <div class="kv"><span>Patient</span><b>${esc(p.name)} · ${p.age} yrs</b></div>
      <div class="kv"><span>Date</span><b>${dayLabel(rx.d)}</b></div>
      <div class="kv"><span>Diagnosis</span><b>${esc(rx.diagnosis)}</b></div>
      <div class="sec-title" style="font-size:15px">Medicines</div>
      ${rx.meds.map((m, i) => `<div class="med"><div class="med-n">${i + 1}</div><div style="flex:1"><b>${esc(m.name)}</b>
        <small>${esc(m.dose)} · ${whenText(m.when)} · ${m.days} days${m.note ? " · " + esc(m.note) : ""}</small></div><span class="when">${m.when}</span></div>`).join("")}
      ${rx.advice ? `<div class="advice"><small>Advice</small>${esc(rx.advice)}</div>` : ""}
    </div>`.replace("{{name}}", api.app.name);
  },
  "record"(api) {
    const r = api.state.recs.find(x => x.id === api.state.recId), p = patient(api, r.pid);
    api.$("#recDetail").innerHTML = `<div class="center" style="padding:4px 0 14px"><div class="c-ic big">${r.icon}</div>
      <h2 class="h2">${esc(r.title)}</h2><p class="muted">${esc(r.type)} · ${dayLabel(r.d)} · ${esc(p.name)}</p><div style="margin-top:8px">${status(r.status)}</div></div>
      ${r.items.length ? `<div class="box">${r.items.map(([k, v, f]) => `<div class="kv"><span>${esc(k)}</span><b class="${f ? "flag" : ""}">${esc(v)}${f ? (f === "high" ? " ↑" : " ↓") : ""}</b></div>`).join("")}</div>` : ""}
      ${r.note ? `<div class="advice mt"><small>Doctor's note</small>${esc(r.note)}</div>` : ""}
      ${r.file ? `<div class="box mt" style="display:flex;gap:10px;align-items:center"><span style="font-size:26px">📎</span><div><b style="font-size:14px">${esc(r.title)}.pdf</b><div class="muted" style="font-size:12px">Attached file</div></div></div>` : ""}`;
  },
  "a-rx-new"(api) {
    const x = api.state.rxDraft;
    api.$("#rxFor").textContent = "For " + patient(api, x.pid).name;
    api.$("#rxDocs").innerHTML = api.state.doctors.map(d =>
      `<button class="pill${d.id === x.did ? " on" : ""}" data-action="rxDoc" data-id="${d.id}">${esc(d.name.replace("Dr. ", "Dr "))}</button>`).join("");
    api.$("#mTimes").innerHTML = TIMES.map(t => `<button class="pill${t === x.when ? " on" : ""}" data-action="rxWhen" data-v="${t}">${t}</button>`).join("");
    api.$("#rxMeds").innerHTML = x.meds.map((m, i) => `<div class="med"><div class="med-n">${i + 1}</div><div style="flex:1"><b>${esc(m.name)}</b>
      <small>${esc(m.dose)} · ${whenText(m.when)} · ${m.days} days${m.note ? " · " + esc(m.note) : ""}</small></div>
      <button class="icon-btn" data-action="delMed" data-i="${i}" style="width:32px;height:32px;font-size:16px">✕</button></div>`).join("");
  },
  "a-record-new"(api) {
    const x = api.state.recDraft;
    api.$("#recFor").textContent = "For " + patient(api, x.pid).name;
    api.$("#recTypes").innerHTML = REC_TYPES.map(([t, ic]) => `<button class="pill${t === x.type ? " on" : ""}" data-action="recType" data-v="${t}">${ic} ${t}</button>`).join("");
    api.$$('[data-action="recStatus"]').forEach(b => b.classList.toggle("on", b.dataset.v === x.status));
    api.$("#recFileBtn").textContent = x.file ? "📎 File attached ✓ (tap to remove)" : "📎 Attach PDF / photo";
  },
  "p-services"(api) {
    const cat = api.state.svcCat, q = api.$("#svcSearch").value.trim().toLowerCase();
    api.$("#svcCats").innerHTML = [["all", "", "All"], ...SERVICE_CATS].map(([g, ic, label]) =>
      `<button class="pill${g === cat ? " on" : ""}" data-action="svcCat" data-g="${g}">${ic} ${label}</button>`).join("");
    const list = api.state.services.filter(x => x.active && (q ? (x.name + " " + x.desc).toLowerCase().includes(q) : cat === "all" || x.cat === cat));   // search looks in every category
    api.$("#svcCount").textContent = `${list.length} treatment${list.length === 1 ? "" : "s"}`;
    api.$("#svcList").innerHTML = list.map(x => svcRow(x)).join("") || `<div class="box muted center">No treatments found</div>`;
  },
  "p-service"(api) {
    const x = service(api, api.state.svcId), d = doctor(api, x.did), c = catOf(x.cat);
    const prog = api.state.courses.find(k => k.did === x.did && x.name.split(" ")[0] && k.name.toLowerCase().includes(x.name.split(" ")[0].toLowerCase()));
    api.$("#svcDetail").innerHTML = `<div class="center" style="padding:4px 0 14px"><div class="c-ic big">${c[1]}</div>
      <h2 class="h2">${esc(x.name)}</h2><p class="muted">${c[2]} · Nova Aesthetic Clinic</p></div>
      <div class="box"><div style="font-size:14px;line-height:1.5">${esc(x.desc)}</div></div>
      <div class="box mt"><div class="kv"><span>Duration</span><b>${mins(x.mins)}</b></div><div class="kv"><span>Price</span><b>${priceText(x.price)}</b></div>
        <div class="kv"><span>Doctor</span><b>${esc(d.name)}</b></div><div class="kv"><span>Visit</span><b>In clinic, ${CLINIC.area}</b></div></div>
      ${prog ? `<div class="sec-title" style="font-size:15px">Treatment program</div><button class="course-strip" data-go="p-courses"><span class="c-ic">${prog.emoji}</span>
        <div class="mid"><b>${esc(prog.name)}</b><div class="muted" style="font-size:12.5px">${prog.months} months · ${perMonthText(prog)} · ${money(prog.price)}</div></div><span class="chev">›</span></button>` : ""}`;
  },
  "a-services"(api) {
    const cat = api.state.asvcCat, q = api.$("#asvcSearch").value.trim().toLowerCase(), all = api.state.services;
    const booked = api.state.appts.filter(a => a.sid).length;
    api.$("#asvcStats").innerHTML = `<div class="stat"><b>${all.filter(x => x.active).length}</b><small>Live services</small></div>
      <div class="stat"><b>${booked}</b><small>Service bookings</small></div>`;
    api.$("#asvcCats").innerHTML = [["all", "", "All"], ...SERVICE_CATS].map(([g, ic, label]) =>
      `<button class="pill${g === cat ? " on" : ""}" data-action="asvcCat" data-g="${g}">${ic} ${label} <small class="muted">${g === "all" ? all.length : all.filter(x => x.cat === g).length}</small></button>`).join("");
    const list = all.filter(x => q ? x.name.toLowerCase().includes(q) : cat === "all" || x.cat === cat);
    api.$("#asvcList").innerHTML = list.map(x => svcRow(x, true)).join("") || `<div class="box muted center">No services</div>`;
  },
  "a-service-edit"(api) {
    const x = api.state.svcDraft;
    api.$("#sveTitle").textContent = x.id ? "Edit service" : "New service";
    api.$("#sveCats").innerHTML = SERVICE_CATS.map(([g, ic, label]) => `<button class="pill${g === x.cat ? " on" : ""}" data-action="sveCat" data-g="${g}">${ic} ${label}</button>`).join("");
    api.$("#sveDocs").innerHTML = api.state.doctors.map(d => `<button class="pill${d.id === x.did ? " on" : ""}" data-action="sveDoc" data-id="${d.id}">${esc(d.name.replace("Dr. ", "Dr "))}</button>`).join("");
    api.$("#sveActive").classList.toggle("on", x.active);
  },
  "p-login"(api) {
    api.$("#lPatients").innerHTML = api.state.patients.map(p =>
      `<button class="cred" data-action="lFill" data-id="${p.id}"><div class="avatar" style="width:34px;height:34px;font-size:12px">${initials(p.name)}</div>
        <div style="flex:1"><b>${esc(p.name)}</b><small>👤 ${esc(p.user)} &nbsp; 🔑 ${esc(p.pass)}</small></div></button>`).join("");
  },
  "p-notifs"(api) {
    const mine = api.state.notifs.filter(n => n.pid === api.state.me);   // only this patient's notifications
    api.$("#pNotifList").innerHTML = mine.length ? mine.map(n => `
      <button class="notif${n.read ? "" : " unread"}" data-action="openNotif" data-id="${n.id}" style="width:100%;text-align:left">
        <div class="ni">${n.icon}</div><div style="flex:1"><b>${esc(n.title)}</b><p>${esc(n.text)}</p><small>${n.d === 0 ? "Just now" : dayLabel(n.d)}</small></div>
      </button>`).join("") : `<div class="box muted center">No notifications yet</div>`;
    mine.forEach(n => n.read = true); updateBell(api);    // opening the list marks them read
  },
  "p-profile"(api) {
    const p = patient(api, api.state.me);
    api.$("#pProfHead").innerHTML = `<div class="avatar lg">${initials(p.name)}</div><h2 class="h2">${esc(p.name)}</h2><p class="muted">${p.age} yrs · ${p.gender} · ${esc(p.phone)}</p>`;
    api.$("#pRecCount").textContent = api.state.recs.filter(r => r.pid === p.id).length || "";
    api.$("#pRxCount").textContent = api.state.rxs.filter(r => r.pid === p.id).length || "";
    api.$("#pMed").innerHTML = `<div class="info"><small>Blood</small><b>${p.blood}</b></div>
      <div class="info"><small>Age</small><b>${p.age}</b></div><div class="info"><small>Visits</small><b>${p.history.length}</b></div>
      <div class="info wide"><small>Allergies</small><b>${esc(p.allergies)}</b></div>
      <div class="info wide"><small>Conditions</small><b>${esc(p.conditions)}</b></div>`;
    const mine = api.state.enrolls.filter(e => e.pid === p.id && e.status !== "declined");
    api.$("#pProfCourses").innerHTML = mine.length ? mine.map(e => enrollCard(api, e, "patient")).join("")
      : `<button class="list-row" data-go="p-courses" style="width:100%"><div class="li">✨</div><span>No course yet · see treatment programs</span>›</button>`;
  },

  /* ---------- doctor ---------- */
  "a-appt"(api) {
    const a = appt(api, api.state.apptId), p = patient(api, a.pid);
    const btns = {
      pending:   `<div class="seg mt"><button data-action="decline" data-id="${a.id}">Decline</button><button class="on" data-action="accept" data-id="${a.id}">Accept</button></div>`,
      confirmed: `<button class="btn mt" data-action="complete" data-id="${a.id}">Mark as Completed</button><button class="btn ghost" data-action="reschedule">Reschedule</button>`,
      completed: `<button class="btn mt" data-action="startRx" data-pid="${p.id}" data-did="${a.did}">💊 Write prescription</button><button class="btn ghost" data-action="openPatient" data-id="${p.id}">Open patient record</button>`,
    }[a.status] || "";
    api.$("#dApptDetail").innerHTML = `
      <button class="pt-head" data-action="openPatient" data-id="${p.id}">
        <div class="avatar">${initials(p.name)}</div>
        <div style="flex:1"><b>${esc(p.name)}</b><span class="muted">${p.age} yrs · ${p.gender} · ${p.blood}</span></div><span class="chev">›</span>
      </button>
      <div class="box">
        <div class="kv"><span>Doctor</span><b>${esc(doctor(api, a.did).name)}</b></div>
        <div class="kv"><span>Date</span><b>${dayLabel(a.d)}</b></div>
        <div class="kv"><span>Time</span><b>${a.time}</b></div>
        <div class="kv"><span>Visit</span><b>${a.type === "Video" ? "📹 Video call" : "🏥 In clinic"}</b></div>
        <div class="kv"><span>Reason</span><b>${esc(a.reason)}</b></div>
        <div class="kv"><span>Status</span>${status(a.status)}</div>
      </div>
      <div class="info-grid mt">
        <div class="info wide"><small>⚠️ Allergies</small><b>${esc(p.allergies)}</b></div>
        <div class="info wide"><small>Conditions</small><b>${esc(p.conditions)}</b></div>
      </div>
      ${btns}`;
  },

  /* ---------- clinic admin ---------- */
  "a-home"(api) {
    const all = api.state.appts, docs = api.state.doctors;
    const today = all.filter(a => a.d === 0 && ["confirmed", "completed"].includes(a.status));
    const pending = sortAppts(all.filter(isPending));
    const revenue = 118400 + all.filter(a => a.status === "completed").reduce((s, a) => s + doctor(api, a.did).fee, 0)
      + api.state.enrolls.reduce((t, e) => t + e.payments.filter(x => x.d >= -30).reduce((u, x) => u + x.amount, 0), 0);   // course payments this month
    const act = api.state.enrolls.filter(e => e.status === "active"), reqs = api.state.enrolls.filter(e => e.status === "requested").length;
    api.$("#aCourses").innerHTML = `<button class="course-strip mt" data-go="a-courses"><span class="c-ic">📋</span>
      <div class="mid"><b>Treatment courses</b><div class="muted" style="font-size:12.5px">${act.length} active · ${money(act.reduce((t, e) => t + dueOf(e), 0))} dues${reqs ? ` · <b style="color:#B45309;display:inline">${reqs} new request${reqs > 1 ? "s" : ""}</b>` : ""}</div></div>
      <span class="chev">›</span></button>`;
    api.$("#aDate").textContent = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
    api.$("#aStats").innerHTML = `
      <button class="stat hl" data-action="aStatus" data-f="confirmed" data-go="a-appts"><b>${today.length}</b><small>Today's bookings</small></button>
      <button class="stat" data-action="aStatus" data-f="pending" data-go="a-appts"><b>${pending.length}</b><small>Pending requests</small></button>
      <button class="stat" data-go="a-doctors"><b>${docs.filter(d => d.active).length}<span class="of">/${docs.length}</span></b><small>Doctors available</small></button>
      <button class="stat" data-go="a-patients"><b>${api.state.patients.length}</b><small>Patients</small></button>`;
    api.$("#aRevenue").innerHTML = `<div><small>Revenue this month</small><b>${money(revenue)}</b></div><span class="up">▲ 12%</span>`;
    api.$("#aDocsToday").innerHTML = docs.map(d => {
      const n = all.filter(a => a.did === d.id && a.d === 0 && ["confirmed", "completed"].includes(a.status)).length;
      return `<button class="doc-row${d.active ? "" : " off"}" data-action="openADoc" data-id="${d.id}">
        <div class="doc-av" style="background:${d.bg};width:46px;height:46px;font-size:24px">${d.emoji}</div>
        <div class="mid"><b>${esc(d.name)}</b><div class="muted" style="font-size:12.5px">${d.spec}</div></div>
        ${d.active ? `<span class="count-chip">${n} today</span>` : `<span class="st st-cancelled">On leave</span>`}</button>`;
    }).join("");
    api.$("#aPending").innerHTML = pending.length ? `<div class="row sec-title"><span>Pending requests</span><button class="link" data-action="aStatus" data-f="pending" data-go="a-appts">See all</button></div>`
      + pending.slice(0, 2).map(a => `<div class="appt-wrap">${apptRow(api, a, "admin")}${acceptBtns(a)}</div>`).join("") : "";
  },
  "a-doctors"(api) {
    api.$("#aDocCount").textContent = `${api.state.doctors.filter(d => d.active).length} available · ${api.state.doctors.filter(d => !d.active).length} on leave`;
    api.$("#aDocList").innerHTML = api.state.doctors.map(d => {
      const up = api.state.appts.filter(a => a.did === d.id && a.d >= 0 && ["pending", "confirmed"].includes(a.status)).length;
      return `<div class="doc-row${d.active ? "" : " off"}" data-action="openADoc" data-id="${d.id}">
        <div class="doc-av" style="background:${d.bg}">${d.emoji}</div>
        <div class="mid"><b>${esc(d.name)}</b><div class="muted" style="font-size:13px">${d.spec} · ${money(d.fee)}</div>
          <div class="muted" style="font-size:12px">${up} upcoming · ${d.active ? "Available" : "On leave"}</div></div>
        <button class="toggle${d.active ? " on" : ""}" data-action="toggleDoc" data-id="${d.id}" aria-label="Available"></button></div>`;
    }).join("");
  },
  "a-doctor"(api) {
    const d = doctor(api, api.state.aDocId), mine = api.state.appts.filter(a => a.did === d.id);
    const upcoming = sortAppts(mine.filter(a => a.d >= 0 && ["pending", "confirmed"].includes(a.status)));
    const patientsSeen = new Set(mine.map(a => a.pid)).size;
    api.$("#aDocDetail").innerHTML = `
      <div class="doc-hero"><div class="doc-av" style="background:${d.bg}">${d.emoji}</div>
        <h2 class="h2">${esc(d.name)}</h2><p class="muted">${d.spec} · ${d.exp} yrs experience</p>
        <div style="margin-top:10px">${d.active ? `<span class="st st-confirmed">Available</span>` : `<span class="st st-cancelled">On leave</span>`}</div></div>
      <div class="stat-grid mt">
        <div class="stat center"><b>${upcoming.length}</b><small>Upcoming</small></div>
        <div class="stat center"><b>${mine.filter(a => a.status === "completed").length}</b><small>Completed</small></div>
        <div class="stat center"><b>${patientsSeen}</b><small>Patients</small></div>
      </div>
      <div class="list">
        <div class="list-row"><div class="li">✅</div><span>Available for bookings</span><button class="toggle${d.active ? " on" : ""}" data-action="toggleDoc" data-id="${d.id}"></button></div>
        <button class="list-row" data-toast="Consultation fee: ${money(d.fee)}"><div class="li">💳</div><span>Fee</span><b style="font-size:14px">${money(d.fee)}</b></button>
        <button class="list-row" data-toast="Mon–Sat · 9:00–12:30, 16:00–18:30"><div class="li">🕘</div><span>Timings</span>›</button>
        <button class="list-row" data-toast="Calling ${esc(d.name)}"><div class="li">📞</div><span>Contact doctor</span>›</button>
      </div>
      <div class="sec-title" style="font-size:16px">Upcoming appointments</div>
      ${upcoming.length ? upcoming.map(a => apptRow(api, a, "doctor")).join("") : `<div class="box muted center">No upcoming appointments</div>`}`;
  },
  "a-patients"(api) {
    const q = api.$("#aSearch").value.trim().toLowerCase();
    const list = api.state.patients.filter(p => !q || p.name.toLowerCase().includes(q) || String(p.phone).includes(q));
    api.$("#aPCount").textContent = `${list.length} patient${list.length === 1 ? "" : "s"}`;
    api.$("#aPatientList").innerHTML = list.map(p => {
      const next = sortAppts(api.state.appts.filter(a => a.pid === p.id && a.d >= 0 && ["pending", "confirmed"].includes(a.status)))[0];
      return `<button class="doc-row" data-action="openPatient" data-id="${p.id}">
        <div class="avatar" style="width:50px;height:50px">${initials(p.name)}</div>
        <div class="mid"><b>${esc(p.name)}</b><div class="muted" style="font-size:13px">${p.age} yrs · ${p.gender} · ${esc(p.phone)}</div>
        <div style="font-size:12px;color:${next ? "var(--brand)" : "var(--app-muted)"}">${next ? `Next: ${dayLabel(next.d)} · ${esc(doctor(api, next.did).name)}` : "No upcoming visit"}</div></div>
        <span class="chev">›</span></button>`;
    }).join("") || `<div class="empty"><div class="big">🔍</div>No patient found</div>`;
  },
  "a-patient"(api) {
    const p = patient(api, api.state.patientId);
    const mine = sortAppts(api.state.appts.filter(a => a.pid === p.id));
    const upcoming = mine.filter(a => a.d >= 0 && ["pending", "confirmed"].includes(a.status));
    const past = mine.filter(a => !upcoming.includes(a)).reverse();
    api.$("#aPatientDetail").innerHTML = `
      <div class="pt-head"><div class="avatar">${initials(p.name)}</div>
        <div><b>${esc(p.name)}</b><span class="muted">${p.age} yrs · ${p.gender} · ${p.blood}</span><br><span class="muted" style="font-size:13px">${esc(p.phone)}</span></div></div>
      <div class="seg"><button class="on" data-action="aBook">＋ Book appointment</button><button data-toast="Calling ${esc(p.phone)}">📞 Call patient</button></div>
      <div class="box mt">
        <div class="row" style="margin-bottom:4px"><b style="font-size:14.5px">🔐 App login</b><button class="link" data-action="resetPass" data-id="${p.id}" style="font-size:13px">Reset password</button></div>
        <div class="kv"><span>Username</span><b>${esc(p.user)}</b></div>
        <div class="kv"><span>Password</span><b>${api.state.showPass ? esc(p.pass) : "••••••••"} <button class="link" data-action="showPass" style="font-size:12.5px;margin-left:6px">${api.state.showPass ? "Hide" : "Show"}</button></b></div>
        <button class="btn ghost" data-toast="Demo: login details sent to ${esc(p.phone)} on WhatsApp" style="margin:8px 0 0">📤 Send login to patient</button>
      </div>
      <div class="info-grid mt">
        <div class="info wide"><small>⚠️ Allergies</small><b>${esc(p.allergies)}</b></div>
        <div class="info wide"><small>Conditions</small><b>${esc(p.conditions)}</b></div>
      </div>
      <div class="row sec-title" style="font-size:16px"><span>Treatment courses</span><button class="link" data-action="startEnroll" data-id="${p.id}">＋ Start course</button></div>
      ${(() => { const list = api.state.enrolls.filter(e => e.pid === p.id && e.status !== "declined");
        return list.length ? list.map(e => enrollCard(api, e, "admin-patient")).join("") : `<div class="box muted center">Not on any course</div>`; })()}
      <div class="row sec-title" style="font-size:16px"><span>Prescriptions</span><button class="link" data-action="startRx" data-pid="${p.id}">＋ Write</button></div>
      ${(() => { const list = api.state.rxs.filter(r => r.pid === p.id).sort(byNewest);
        return list.length ? list.map(rx => rxRow(api, rx)).join("") : `<div class="box muted center">No prescriptions yet</div>`; })()}
      <div class="row sec-title" style="font-size:16px"><span>Medical records</span><button class="link" data-action="startRec" data-pid="${p.id}">＋ Add report</button></div>
      ${(() => { const list = api.state.recs.filter(r => r.pid === p.id).sort(byNewest);
        return list.length ? list.map(recRow).join("") : `<div class="box muted center">No reports yet</div>`; })()}
      <div class="sec-title" style="font-size:16px">Upcoming (${upcoming.length})</div>
      ${upcoming.length ? upcoming.map(a => apptRow(api, a, "admin")).join("") : `<div class="box muted center">No upcoming appointments</div>`}
      <div class="sec-title" style="font-size:16px">Past visits (${past.length})</div>
      ${past.length ? past.map(a => apptRow(api, a, "admin")).join("") : `<div class="box muted center">No past visits</div>`}`;
  },
  "a-appts"(api) {
    const f = api.state.aStatus, dId = api.state.aDoc;
    api.$$('[data-select="af"]').forEach(b => b.classList.toggle("on", b.dataset.f === f));
    api.$("#aDocFilter").innerHTML = [`<button class="pill${dId === "all" ? " on" : ""}" data-action="aDoc" data-id="all">All doctors</button>`]
      .concat(api.state.doctors.map(d => `<button class="pill${dId === d.id ? " on" : ""}" data-action="aDoc" data-id="${d.id}">${esc(d.name.replace("Dr. ", "Dr "))}</button>`)).join("");
    const list = sortAppts(api.state.appts.filter(a => (f === "all" || a.status === f) && (dId === "all" || a.did === dId)));
    if (f === "completed") list.reverse();
    api.$("#aApptCount").textContent = `${list.length} booking${list.length === 1 ? "" : "s"}`;
    api.$("#aApptList").innerHTML = list.length ? list.map(a => a.status === "pending"
      ? `<div class="appt-wrap">${apptRow(api, a, "admin")}${acceptBtns(a)}</div>` : apptRow(api, a, "admin")).join("")
      : `<div class="empty"><div class="big">📋</div><b style="color:var(--app-text)">No bookings</b><p>Nothing matches this filter</p></div>`;
  },

  /* ---------- treatment courses: patient ---------- */
  "p-courses"(api) {
    const mine = api.state.enrolls.filter(e => e.pid === api.state.me && e.status !== "declined");
    api.$("#myCourses").innerHTML = mine.length ? mine.map(e => enrollCard(api, e, "patient")).join("")
      : `<div class="box muted center">You are not on any course yet. Explore programs below 👇</div>`;
    api.$("#programList").innerHTML = api.state.courses.map(c => {
      const has = mine.find(e => e.cid === c.id && e.status !== "completed");
      return `<div class="program">
        <div class="row" style="justify-content:flex-start"><div class="c-ic">${c.emoji}</div>
          <div class="mid"><b>${esc(c.name)}</b><div class="muted" style="font-size:12.5px">${esc(doctor(api, c.did).name)}</div></div>
          <div style="text-align:right"><b class="fee">${money(c.price)}</b><div class="muted" style="font-size:11.5px">${money(Math.round(c.price / c.months))}/month</div></div></div>
        <p class="muted" style="font-size:13px;line-height:1.5;margin:10px 0">${esc(c.desc)}</p>
        <div class="tags"><span>🗓 ${c.months} months</span><span>🔁 ${perMonthText(c)}</span><span>✅ ${totalSessions(c)} sessions</span></div>
        ${has ? `<button class="btn outline mt" data-toast="${has.status === "requested" ? "Request already sent" : "You are already on this course"}">${has.status === "requested" ? "Request sent ✓" : "Already joined ✓"}</button>`
              : `<button class="btn mt" data-action="joinCourse" data-id="${c.id}">Request to Join</button>`}
      </div>`;
    }).join("");
  },
  "p-course"(api) {
    const e = enrollment(api, api.state.enrollId), c = course(api, e.cid), d = doctor(api, c.did), total = totalSessions(c);
    const paid = paidOf(e), due = dueOf(e), next = nextSession(api, e);
    const month = Math.min(c.months, Math.floor(-e.start / 30) + 1);
    api.$("#courseDetail").innerHTML = `
      <div class="course-hero"><div class="c-ic big">${c.emoji}</div>
        <h2 class="h2">${esc(c.name)}</h2><p class="muted">${esc(d.name)} · ${perMonthText(c)}</p>
        <div style="margin-top:10px">${status(e.status)}</div></div>
      ${e.status === "requested" ? `<div class="box mt muted center">Your request is with the clinic. They will confirm the start date and fee.</div>` : `
      <div class="stat-grid mt">
        <div class="stat center"><b>${e.done}/${total}</b><small>Sessions</small></div>
        <div class="stat center"><b>${month}/${c.months}</b><small>Month</small></div>
        <div class="stat center"><b>${due ? money(due) : "Paid"}</b><small>Due</small></div>
      </div>
      <div class="box mt" style="display:flex;gap:12px;align-items:center">
        <span style="font-size:22px">📅</span>
        <div style="flex:1"><small class="muted">Next session</small><br><b>${next ? `${dayLabel(next.d)}, ${next.time}` : "Not booked yet"}</b></div>
        ${next ? status(next.status) : ""}
      </div>
      ${e.status === "active" ? `<div class="seg mt">
        <button class="on" data-action="bookCourse" data-id="${e.id}">📅 Book session</button>
        ${due ? `<button data-action="payStart" data-id="${e.id}">💳 Pay ${money(installment(api, e))}</button>` : `<button data-toast="Course fully paid">✅ Fully paid</button>`}
      </div>` : ""}
      <div class="sec-title" style="font-size:16px">Sessions</div>
      <div class="sessions">${Array.from({ length: total }, (_, i) => {
        const n = i + 1, cls = n <= e.done ? "done" : next && n === e.done + 1 ? "booked" : "";
        return `<span class="sess ${cls}">${n <= e.done ? "✓" : n}</span>`; }).join("")}</div>
      <div class="sec-title" style="font-size:16px">Payments</div>
      <div class="box">
        <div class="prog" style="margin:0 0 6px"><div class="row"><span>Paid ${money(paid)}</span><b>${money(e.price)}</b></div>${bar(paid / e.price * 100, "pay")}</div>
        ${e.payments.slice().reverse().map(x => `<div class="kv"><span>${dayLabel(x.d)} · ${x.mode}</span><b>${money(x.amount)}</b></div>`).join("")}
        <div class="kv"><span>Balance due</span><b style="color:${due ? "#B45309" : "#15803D"}">${money(due)}</b></div>
      </div>`}`;
  },
  "p-pay"(api) {
    const e = enrollment(api, api.state.enrollId), c = course(api, e.cid), inst = installment(api, e), due = dueOf(e);
    const amt = api.state.payFull ? due : inst;
    api.$("#payCourse").innerHTML = `<div class="row" style="justify-content:flex-start"><div class="c-ic">${c.emoji}</div>
      <div class="mid"><b>${esc(c.name)}</b><div class="muted" style="font-size:12.5px">Balance due ${money(due)}</div></div></div>`;
    api.$("#payOptions").innerHTML = `
      <button class="${api.state.payFull ? "" : "on"}" data-action="payOpt" data-v="inst">This month<br><b>${money(inst)}</b></button>
      <button class="${api.state.payFull ? "on" : ""}" data-action="payOpt" data-v="full"${due === inst ? " disabled" : ""}>Full balance<br><b>${money(due)}</b></button>`;
    api.$("#payTotal").textContent = money(amt);
    api.$("#payBtn").textContent = "Pay " + money(amt);
  },

  /* ---------- treatment courses: admin ---------- */
  "a-courses"(api) {
    const all = api.state.enrolls, active = all.filter(e => e.status === "active");
    api.$$('[data-select="ct"]').forEach(b => b.classList.toggle("on", b.dataset.v === api.state.cTab));
    api.$("#cStats").innerHTML = `
      <div class="stat"><b>${active.length}</b><small>Active courses</small></div>
      <div class="stat"><b>${money(all.reduce((t, e) => t + paidOf(e), 0))}</b><small>Collected</small></div>
      <div class="stat"><b style="color:#B45309">${money(active.reduce((t, e) => t + dueOf(e), 0))}</b><small>Pending dues</small></div>`;
    const req = all.filter(e => e.status === "requested");
    api.$("#cRequests").innerHTML = req.length ? `<div class="sec-title" style="font-size:16px">Join requests (${req.length})</div>` + req.map(e => enrollCard(api, e, "admin")).join("") : "";
    if (api.state.cTab === "patients") {
      const list = all.filter(e => ["active", "completed"].includes(e.status)).sort((a, b) => (a.status === "completed") - (b.status === "completed"));
      api.$("#cList").innerHTML = `<button class="btn outline" data-action="startEnroll" data-id="">＋ Enroll a patient</button><div class="mt"></div>`
        + (list.map(e => enrollCard(api, e, "admin")).join("") || `<div class="box muted center">No patients on courses</div>`);
    } else {
      api.$("#cList").innerHTML = `<button class="btn outline" data-go="a-program-new">＋ New program</button><div class="mt"></div>` + api.state.courses.map(c => {
        const n = all.filter(e => e.cid === c.id && e.status === "active").length;
        return `<div class="program"><div class="row" style="justify-content:flex-start"><div class="c-ic">${c.emoji}</div>
          <div class="mid"><b>${esc(c.name)}</b><div class="muted" style="font-size:12.5px">${esc(doctor(api, c.did).name)}</div></div><b class="fee">${money(c.price)}</b></div>
          <div class="tags mt"><span>🗓 ${c.months} months</span><span>🔁 ${perMonthText(c)}</span><span>👥 ${n} active</span></div></div>`;
      }).join("");
    }
  },
  "a-enroll"(api) {
    const e = enrollment(api, api.state.enrollId), c = course(api, e.cid), p = patient(api, e.pid), total = totalSessions(c);
    const paid = paidOf(e), due = dueOf(e), next = nextSession(api, e);
    api.$("#enrollDetail").innerHTML = `
      <button class="pt-head" data-action="openPatient" data-id="${p.id}"><div class="avatar">${initials(p.name)}</div>
        <div style="flex:1"><b>${esc(p.name)}</b><span class="muted">${esc(p.phone)}</span></div><span class="chev">›</span></button>
      <div class="box">
        <div class="kv"><span>Course</span><b>${c.emoji} ${esc(c.name)}</b></div>
        <div class="kv"><span>Doctor</span><b>${esc(doctor(api, c.did).name)}</b></div>
        <div class="kv"><span>Duration</span><b>${c.months} months · ${perMonthText(c)}</b></div>
        <div class="kv"><span>Started</span><b>${dayLabel(e.start)}</b></div>
        <div class="kv"><span>Plan</span><b>${e.plan === "full" ? "Full payment" : "Monthly " + money(Math.round(e.price / c.months))}</b></div>
        <div class="kv"><span>Status</span>${status(e.status)}</div>
      </div>
      ${e.status === "requested" ? `<div class="seg mt"><button data-action="declineEnroll" data-id="${e.id}">Decline</button><button class="on" data-action="approveEnroll" data-id="${e.id}">Approve & start</button></div>` : `
      <div class="sec-title" style="font-size:16px">Sessions</div>
      <div class="box">
        <div class="row"><div><b style="font-size:22px">${e.done}</b><span class="muted"> / ${total} done</span></div>
          <div class="stepper"><button data-action="sessMinus" data-id="${e.id}">−</button><button data-action="sessPlus" data-id="${e.id}">+</button></div></div>
        ${bar(e.done / total * 100)}
        <div class="muted" style="font-size:13px;margin-top:10px">Next: ${next ? `${dayLabel(next.d)}, ${next.time} (${next.status})` : "not booked"}</div>
        ${e.status === "active" ? `<button class="btn mt" data-action="aBookCourse" data-id="${e.id}">Book next session</button>` : ""}
      </div>
      <div class="sec-title" style="font-size:16px">Payments</div>
      <div class="box">
        <div class="row"><div><small class="muted">Paid</small><br><b style="font-size:20px;color:#15803D">${money(paid)}</b></div>
          <div style="text-align:right"><small class="muted">Due</small><br><b style="font-size:20px;color:${due ? "#B45309" : "#15803D"}">${money(due)}</b></div></div>
        ${bar(paid / e.price * 100, "pay")}
        ${e.payments.slice().reverse().map(x => `<div class="kv"><span>${dayLabel(x.d)} · ${x.mode}</span><b>${money(x.amount)}</b></div>`).join("") || `<p class="muted mt">No payments yet</p>`}
      </div>
      ${due ? `<div class="sec-title" style="font-size:16px">Add payment</div>
      <input class="input" id="payAmt" inputmode="numeric" value="${installment(api, e)}" placeholder="Amount (₹)">
      <div class="seg three"><button class="on" data-select="pm">Cash</button><button data-select="pm">UPI</button><button data-select="pm">Card</button></div>
      <button class="btn mt" data-action="addPayment" data-id="${e.id}">Save Payment</button>` : ""}
      ${e.status === "active" ? `<button class="btn ghost" data-action="endCourse" data-id="${e.id}">Mark course completed</button>` : ""}`}`;
  },
  "a-enroll-new"(api) {
    const n = api.state.newEnroll, c = course(api, n.cid);
    api.$("#enPatients").innerHTML = api.state.patients.map(p =>
      `<button class="pill${p.id === n.pid ? " on" : ""}" data-action="enPick" data-k="pid" data-id="${p.id}">${esc(p.name)}</button>`).join("");
    api.$("#enPrograms").innerHTML = api.state.courses.map(x =>
      `<button class="pill${x.id === n.cid ? " on" : ""}" data-action="enPick" data-k="cid" data-id="${x.id}">${x.emoji} ${esc(x.name)}</button>`).join("");
    api.$("#enInfo").innerHTML = `
      <div class="kv"><span>Doctor</span><b>${esc(doctor(api, c.did).name)}</b></div>
      <div class="kv"><span>Duration</span><b>${c.months} months · ${perMonthText(c)}</b></div>
      <div class="kv"><span>Total sessions</span><b>${totalSessions(c)}</b></div>
      <div class="kv"><span>Standard fee</span><b>${money(c.price)}</b></div>`;
    api.$$('[data-action="enPlan"]').forEach(b => b.classList.toggle("on", b.dataset.v === n.plan));
    const fee = +api.$("#enFee").value || c.price;
    api.$("#enFirstHint").textContent = n.plan === "full" ? `Full fee ${money(fee)}` : `Monthly installment ${money(Math.round(fee / c.months))}`;
  },
  "a-add-patient"(api) {
    const n = api.state.npCourse, c = n.cid && course(api, n.cid);
    api.$("#npCourses").innerHTML = `<button class="pill${c ? "" : " on"}" data-action="npPick" data-id="">No course</button>` +
      api.state.courses.map(x => `<button class="pill${x.id === n.cid ? " on" : ""}" data-action="npPick" data-id="${x.id}">${x.emoji} ${esc(x.name)}</button>`).join("");
    api.$("#npCourseBox").style.display = c ? "" : "none";
    if (!c) return;
    api.$("#npInfo").innerHTML = `
      <div class="kv"><span>Doctor</span><b>${esc(doctor(api, c.did).name)}</b></div>
      <div class="kv"><span>Duration</span><b>${c.months} months · ${perMonthText(c)}</b></div>
      <div class="kv"><span>Standard fee</span><b>${money(c.price)}</b></div>`;
    api.$$('[data-action="npPlan"]').forEach(b => b.classList.toggle("on", b.dataset.v === n.plan));
    const fee = +api.$("#npFee").value || c.price;
    api.$("#npHint").textContent = n.plan === "full" ? `Full fee ${money(fee)}` : `Monthly installment ${money(Math.round(fee / c.months))}`;
  },
  "a-program-new"(api) {
    api.$("#progDocs").innerHTML = api.state.doctors.filter(d => d.active).map((d, i) =>
      `<button class="pill${i ? "" : " on"}" data-select="pdoc" data-id="${d.id}">${esc(d.name.replace("Dr. ", "Dr "))}</button>`).join("");
  },
};

/* ---------------- app ---------------- */
TF.register({
  client:  "Nova Aesthetic Clinic",
  name:    "Nova Aesthetic Clinic",
  tagline: "Where medical excellence meets aesthetic perfection",
  colors:  { brand: "#0D9488", brand2: "#2DD4BF" },

  start: "splash",
  tabs: {
    patient: [
      { id: "p-home",    label: "Home",         icon: "home" },
      { id: "p-appts",   label: "Appointments", icon: "calendar" },
      { id: "p-courses", label: "Treatments",   icon: "clipboard" },
      { id: "p-profile", label: "Profile",      icon: "user" },
    ],
    admin: [
      { id: "a-home",     label: "Dashboard", icon: "grid" },
      { id: "a-doctors",  label: "Doctors",   icon: "plus" },
      { id: "a-patients", label: "Patients",  icon: "users" },
      { id: "a-courses",  label: "Courses",   icon: "clipboard" },
      { id: "a-appts",    label: "Bookings",  icon: "calendar" },
    ],
  },

  screens: [
    /* ================= shared ================= */
    {
      id: "splash", title: "Splash", className: "full splash", lightStatus: true,
      next: { to: "role", after: 2200 },
      html: `
        <img class="nova-logo white" src="${LOGO}" alt="Nova Aesthetic Clinic">
        <p>{{tagline}}</p>
        <div class="loader"><i></i></div>
        <div class="powered">Powered by Techfami</div>`
    },
    {
      id: "role", title: "Choose side", className: "white",
      html: `
        <img class="nova-logo" src="${LOGO}" alt="Nova Aesthetic Clinic" style="margin-top:40px">
        <h2 class="h1" style="margin-top:24px">Welcome to {{name}}</h2>
        <p class="muted" style="margin:8px 0 18px;line-height:1.5">One app for patients and the clinic. Choose how you want to continue.</p>
        <button class="role-card" data-action="setRole" data-r="patient" data-go="p-login">
          <div class="ri">🧑</div>
          <div><b>I'm a Patient</b><small>Find doctors, book and manage visits</small></div><span class="chev">›</span>
        </button>
        <button class="role-card" data-action="setRole" data-r="admin" data-go="a-login">
          <div class="ri">🏥</div>
          <div><b>Clinic Admin</b><small>Manage all doctors, patients and bookings</small></div><span class="chev">›</span>
        </button>
        <p class="muted center" style="margin-top:20px;font-size:12.5px">Demo: both share the same data. Schedule a visit as the admin, then log in as that patient to see the notification.</p>`
    },

    /* ================= PATIENT SIDE ================= */
    {
      id: "p-login", title: "Patient: Login", className: "white",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><span></span><span></span></div>
        <div class="avatar" style="width:64px;height:64px;border-radius:20px;font-size:30px">🧑</div>
        <h2 class="h1" style="margin-top:22px">Patient login</h2>
        <p class="muted" style="margin:8px 0 20px">Sign in with the username and password the clinic gave you</p>
        <input class="input" id="lUser" placeholder="Username" autocapitalize="off" autocomplete="off">
        <div class="pw"><input class="input" id="lPass" type="password" placeholder="Password" autocomplete="off">
          <button data-action="pwEye" data-for="lPass">👁</button></div>
        <div class="row" style="margin:-2px 0 4px"><span></span><button class="link" data-toast="Ask the clinic to reset your password" style="font-size:13px">Forgot password?</button></div>
        <button class="btn" data-action="pLogin">Sign In</button>
        <div class="sec-title" style="font-size:15px">Demo accounts <span class="muted" style="font-weight:500;font-size:12.5px">(tap to fill)</span></div>
        <div id="lPatients"></div>`
    },
    {
      id: "p-notifs", title: "Patient: Notifications", tab: "p-home",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Notifications</b><span style="width:44px"></span></div>
        <div id="pNotifList"></div>`
    },
    {
      id: "p-records", title: "Patient: Medical records", tab: "p-profile",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Medical records</b><span style="width:44px"></span></div>
        <div id="pRecList"></div>`
    },
    {
      id: "p-rxs", title: "Patient: Prescriptions", tab: "p-profile",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Prescriptions</b><span style="width:44px"></span></div>
        <div id="pRxList"></div>`
    },
    {
      id: "rx", title: "Prescription", tabs: false,
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Prescription</b><span style="width:44px"></span></div>
        <div id="rxDetail"></div>
        <div class="seg mt"><button data-toast="Demo: prescription PDF downloaded">⬇️ Download PDF</button><button data-toast="Demo: shared on WhatsApp">📤 Share</button></div>`
    },
    {
      id: "record", title: "Medical record", tabs: false,
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Report</b><span style="width:44px"></span></div>
        <div id="recDetail"></div>
        <div class="seg mt"><button data-toast="Demo: opening the report file">📄 View file</button><button data-toast="Demo: shared on WhatsApp">📤 Share</button></div>`
    },
    {
      id: "p-services", title: "Patient: Services", tab: "p-home",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Our services</b><span style="width:44px"></span></div>
        <input class="input" id="svcSearch" placeholder="Search treatments, e.g. hair, laser, facial">
        <div class="pills wrap" id="svcCats"></div>
        <div class="muted" id="svcCount" style="font-size:13px;margin:4px 0 8px"></div>
        <div id="svcList"></div>`
    },
    {
      id: "p-service", title: "Patient: Service detail", tab: "p-home", className: "has-bar",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Treatment</b><span style="width:44px"></span></div>
        <div id="svcDetail"></div>
        <div class="bottom-bar"><button class="btn" data-action="bookService">Book appointment</button></div>`
    },
    {
      id: "p-home", title: "Patient: Home",
      html: `
        <div class="row">
          <div class="row" style="justify-content:flex-start">
            <div class="avatar" id="pAv">RG</div>
            <div><div class="muted" style="font-size:13px">Hello,</div><b id="pHello">Rohan Gupta</b></div>
          </div>
          <button class="icon-btn" data-go="p-notifs">[[icon:bell]]<i class="nbadge" id="pBell" style="display:none">0</i></button>
        </div>
        <div class="search">[[icon:search]]Search doctors, specialities…</div>
        <div class="sec-title">Upcoming appointment</div>
        <div id="pNext"></div>
        <div id="pCourse"></div>
        <div class="sec-title">Specialities</div>
        <div class="pills wrap">
          <button class="pill on" data-select="spec" data-action="spec" data-g="all">All</button>
${SERVICE_CATS.map(([g, ic, label]) => `<button class="pill" data-select="spec" data-action="spec" data-g="${g}">${ic} ${label}</button>`).join("")}
        </div>
        <div class="row sec-title"><span>Our services</span><button class="link" data-action="openServices">See all</button></div>
        <div id="pSvcList"></div>
        <div class="row sec-title"><span>Top doctors</span><span class="muted" style="font-weight:500" id="docCount"></span></div>
        <div id="docList"></div>`
    },
    {
      id: "p-doctor", title: "Patient: Doctor", tab: "p-home", className: "has-bar",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Doctor</b><button class="icon-btn" data-toggle data-toast="Saved to favourites">[[icon:heart]]</button></div>
        <div id="docDetail"></div>
        <div class="bottom-bar">
          <div class="total"><small>Consultation fee</small><b id="docFee"></b></div>
          <button class="btn" style="flex:1" data-action="startBooking">Book Appointment</button>
        </div>`
    },
    {
      id: "p-book", title: "Patient: Book", tab: "p-home", className: "has-bar",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b id="bookTitle">Book appointment</b><span style="width:44px"></span></div>
        <div id="bookDoc"></div>
        <div id="bookOld"></div>
        <div class="sec-title" style="font-size:16px">Select date</div>
        <div class="days" id="bookDays"></div>
        <div class="sec-title" style="font-size:16px">Available time</div>
        <div class="slots" id="bookSlots"></div>
        <div class="sec-title" style="font-size:16px">Visit type</div>
        <div class="seg">
          <button class="on" data-select="vtype" data-action="vtype" data-t="Clinic">🏥 In clinic</button>
          <button data-select="vtype" data-action="vtype" data-t="Video">📹 Video call</button>
        </div>
        <div class="sec-title" style="font-size:16px">Reason for visit</div>
        <input class="input" id="bookReason" placeholder="e.g. Chest pain, regular check-up">
        <div class="bottom-bar">
          <div class="total"><small>Selected</small><b id="bookPick" style="font-size:16px">Pick a time</b></div>
          <button class="btn" style="flex:1" data-action="book" id="bookBtn">Confirm Booking</button>
        </div>`
    },
    {
      id: "p-booked", title: "Patient: Booked", className: "full success",
      html: `
        <div class="check"><div>[[icon:check]]</div></div>
        <h2 class="h1" id="bookedTitle">Request sent!</h2>
        <p class="muted" style="margin:10px 0 20px;line-height:1.5" id="bookedText">The clinic will confirm your appointment shortly. You'll get a notification.</p>
        <div class="box" style="width:100%;text-align:left;margin-bottom:24px" id="bookedSummary"></div>
        <div style="width:100%">
          <button class="btn" data-go="p-appts">My Appointments</button>
          <button class="btn ghost" data-go="p-home">Back to Home</button>
        </div>`
    },
    {
      id: "p-appts", title: "Patient: Appointments",
      html: `
        <div class="top-nav"><span></span><b>My appointments</b><span></span></div>
        <div class="seg" style="margin-bottom:16px">
          <button class="on" data-select="pf" data-action="pFilter" data-f="upcoming">Upcoming</button>
          <button data-select="pf" data-action="pFilter" data-f="past">Past</button>
        </div>
        <div id="pApptList"></div>`
    },
    {
      id: "p-profile", title: "Patient: Profile",
      html: `
        <div class="center" style="padding:10px 0 18px" id="pProfHead"></div>
        <div class="info-grid" id="pMed"></div>
        <div class="row sec-title" style="font-size:16px"><span>My treatment courses</span><button class="link" data-go="p-courses">See all</button></div>
        <div id="pProfCourses"></div>
        <div class="list">
          <button class="list-row" data-go="p-records"><div class="li">📄</div><span>Medical records</span><small class="muted" id="pRecCount"></small>›</button>
          <button class="list-row" data-go="p-rxs"><div class="li">💊</div><span>Prescriptions</span><small class="muted" id="pRxCount"></small>›</button>
          <button class="list-row" data-toast="Add family members to book for them"><div class="li">👨‍👩‍👧</div><span>Family members</span>›</button>
          <div class="list-row"><div class="li">🔔</div><span>Appointment reminders</span><button class="toggle on" data-toggle></button></div>
        </div>
        <div class="list">
          <button class="list-row" data-go="role"><div class="li">🔁</div><span>Switch to Clinic Admin</span>›</button>
          <button class="list-row danger" data-action="pLogout" data-go="role"><div class="li" style="background:#FEE2E2;color:#EF4444">⎋</div><span>Log out</span></button>
        </div>`
    },

    /* ================= CLINIC ADMIN: appointment detail + add patient ================= */
    {
      id: "a-appt", title: "Admin: Appointment", tab: "a-appts",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Appointment</b><span style="width:44px"></span></div>
        <div id="dApptDetail"></div>`
    },
    {
      id: "a-rx-new", title: "Admin: Write prescription", tab: "a-patients",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>New prescription</b><span style="width:44px"></span></div>
        <div class="muted" id="rxFor" style="margin:-6px 0 10px"></div>
        <div class="sec-title" style="font-size:15px;margin-top:0">Doctor</div>
        <div class="pills wrap" id="rxDocs"></div>
        <div class="sec-title" style="font-size:15px">Diagnosis</div>
        <input class="input" id="rxDiag" placeholder="e.g. Viral fever">
        <div class="sec-title" style="font-size:15px">Medicines</div>
        <div id="rxMeds"></div>
        <div class="box">
          <input class="input" id="mName" placeholder="Medicine name, e.g. Paracetamol 650 mg">
          <div class="row" style="gap:10px"><input class="input" id="mDose" placeholder="Dose (1 tablet)" style="flex:2"><input class="input" id="mDays" placeholder="Days" inputmode="numeric" style="flex:1"></div>
          <div class="muted" style="font-size:12.5px;margin-bottom:6px">When (morning - noon - night)</div>
          <div class="pills wrap" id="mTimes"></div>
          <input class="input" id="mNote" placeholder="Note (optional), e.g. after food">
          <button class="btn ghost" data-action="addMed" style="margin:0">＋ Add medicine</button>
        </div>
        <div class="sec-title" style="font-size:15px">Advice</div>
        <input class="input" id="rxAdvice" placeholder="e.g. Rest, drink fluids, come back in 5 days">
        <button class="btn mt" data-action="saveRx">Save & send to patient</button>`
    },
    {
      id: "a-record-new", title: "Admin: Add report", tab: "a-patients",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Add report</b><span style="width:44px"></span></div>
        <div class="muted" id="recFor" style="margin:-6px 0 10px"></div>
        <div class="sec-title" style="font-size:15px;margin-top:0">Type</div>
        <div class="pills wrap" id="recTypes"></div>
        <div class="sec-title" style="font-size:15px">Report name</div>
        <input class="input" id="recTitle" placeholder="e.g. Complete blood count">
        <div class="sec-title" style="font-size:15px">Results <span class="muted" style="font-weight:500;font-size:12.5px">(one per line: test: value)</span></div>
        <textarea class="input" id="recItems" rows="4" placeholder="Haemoglobin: 13.5 g/dL&#10;Platelets: 2.5 lakh" style="resize:none;height:auto"></textarea>
        <div class="sec-title" style="font-size:15px">Result</div>
        <div class="seg"><button data-action="recStatus" data-v="normal">✅ Normal</button><button data-action="recStatus" data-v="review">⚠️ Needs review</button></div>
        <input class="input mt" id="recNote" placeholder="Doctor's note (optional)">
        <button class="btn ghost" data-action="recFile" id="recFileBtn">📎 Attach PDF / photo</button>
        <button class="btn mt" data-action="saveRec">Save & send to patient</button>`
    },
    {
      id: "a-services", title: "Admin: Services", tab: "a-home",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Services</b><button class="icon-btn" data-action="newService" style="font-size:22px;color:var(--brand)">+</button></div>
        <div class="stat-grid two" id="asvcStats"></div>
        <input class="input mt" id="asvcSearch" placeholder="Search services">
        <div class="pills wrap" id="asvcCats"></div>
        <div id="asvcList"></div>`
    },
    {
      id: "a-service-edit", title: "Admin: Edit service", tab: "a-home",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b id="sveTitle">Service</b><span style="width:44px"></span></div>
        <div class="sec-title" style="font-size:15px;margin-top:0">Service name</div>
        <input class="input" id="sveName" placeholder="e.g. Hydra Facial">
        <div class="sec-title" style="font-size:15px">Category</div>
        <div class="pills wrap" id="sveCats"></div>
        <div class="sec-title" style="font-size:15px">Doctor</div>
        <div class="pills wrap" id="sveDocs"></div>
        <div class="row" style="gap:10px">
          <div style="flex:1"><div class="sec-title" style="font-size:15px">Price (₹)</div><input class="input" id="svePrice" inputmode="numeric" placeholder="0 = free consult"></div>
          <div style="flex:1"><div class="sec-title" style="font-size:15px">Minutes</div><input class="input" id="sveMins" inputmode="numeric" placeholder="60"></div>
        </div>
        <div class="sec-title" style="font-size:15px">Description</div>
        <input class="input" id="sveDesc" placeholder="Short description for patients">
        <div class="list"><div class="list-row"><div class="li">👁</div><span>Show to patients</span><button class="toggle" id="sveActive" data-action="sveActive"></button></div></div>
        <button class="btn mt" data-action="saveService">Save service</button>`
    },
    {
      id: "a-add-patient", title: "Admin: Add patient", tab: "a-patients",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>New patient</b><span style="width:44px"></span></div>
        <input class="input" id="nName" placeholder="Full name">
        <div class="row" style="gap:10px">
          <input class="input" id="nAge" placeholder="Age" inputmode="numeric" style="flex:1">
          <input class="input" id="nPhone" placeholder="Phone" style="flex:2">
        </div>
        <div class="sec-title" style="font-size:15px;margin-top:6px">Gender</div>
        <div class="seg"><button class="on" data-select="ng">Male</button><button data-select="ng">Female</button></div>
        <div class="sec-title" style="font-size:15px">Blood group</div>
        <div class="slots" id="nBlood">
          ${["A+","A-","B+","B-","O+","O-","AB+","AB-"].map((b, i) => `<button class="slot${i ? "" : " on"}" data-select="nb">${b}</button>`).join("")}
        </div>
        <input class="input mt" id="nAllergy" placeholder="Allergies (optional)">
        <input class="input" id="nCond" placeholder="Medical conditions (optional)">
        <div class="sec-title" style="font-size:15px">Treatment course <span class="muted" style="font-weight:500;font-size:12.5px">(optional)</span></div>
        <div class="pills wrap" id="npCourses"></div>
        <div id="npCourseBox" style="display:none">
          <div class="box" id="npInfo"></div>
          <div class="sec-title" style="font-size:15px">Course fee (₹)</div>
          <input class="input" id="npFee" inputmode="numeric">
          <div class="muted" style="font-size:12.5px;margin:-4px 0 4px">Change it for a discount or a custom package.</div>
          <div class="sec-title" style="font-size:15px">Payment plan</div>
          <div class="seg"><button data-action="npPlan" data-v="monthly">Monthly installments</button><button data-action="npPlan" data-v="full">Full payment</button></div>
          <div class="sec-title" style="font-size:15px">Paid today (₹)</div>
          <input class="input" id="npPaid" inputmode="numeric">
          <div class="muted" style="font-size:12.5px;margin:-4px 0 4px" id="npHint"></div>
        </div>
        <button class="btn mt" data-action="savePatient">Save Patient</button>`
    },

    /* ================= CLINIC ADMIN ================= */
    {
      id: "a-login", title: "Admin: Login", className: "white",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><span></span><span></span></div>
        <div class="avatar" style="width:64px;height:64px;border-radius:20px;font-size:30px">🏥</div>
        <h2 class="h1" style="margin-top:22px">Clinic admin</h2>
        <p class="muted" style="margin:8px 0 26px">Manage doctors, patients, services and bookings for Nova</p>
        <input class="input" type="email" placeholder="Email" value="admin@novaaestheticclinics.com">
        <input class="input" type="password" placeholder="Password" value="password">
        <button class="btn mt" data-go="a-home" data-toast="Welcome, Clinic Admin">Sign In</button>`
    },
    {
      id: "a-home", title: "Admin: Dashboard",
      html: `
        <div class="row">
          <div class="row" style="justify-content:flex-start">
            <div class="avatar" style="font-size:22px">🏥</div>
            <div><div class="muted" style="font-size:13px" id="aDate"></div><b>Nova · Kurla</b></div>
          </div>
          <button class="icon-btn" data-go="a-settings">[[icon:settings]]</button>
        </div>
        <div class="stat-grid two mt" id="aStats"></div>
        <div class="revenue mt" id="aRevenue"></div>
        <div id="aCourses"></div>
        <div class="quick mt">
          <button data-go="a-services"><span>💆</span>Services</button>
          <button data-go="a-add-doc"><span>👩‍⚕️</span>Add doctor</button>
          <button data-go="a-add-patient"><span>🧑</span>Add patient</button>
          <button data-go="a-patients" data-toast="Pick a patient to book for"><span>📅</span>New booking</button>
        </div>
        <div id="aPending"></div>
        <div class="row sec-title"><span>Doctors today</span><button class="link" data-go="a-doctors">Manage</button></div>
        <div id="aDocsToday"></div>`
    },
    {
      id: "a-doctors", title: "Admin: Doctors",
      html: `
        <div class="top-nav"><span style="width:44px"></span><b>Doctors</b><button class="icon-btn" data-go="a-add-doc" style="font-size:22px;color:var(--brand)">+</button></div>
        <div class="muted" style="margin-bottom:10px" id="aDocCount"></div>
        <div id="aDocList"></div>
        <p class="muted center" style="font-size:12.5px;margin-top:8px">Switch off a doctor to mark them on leave. Patients can't book them until switched on.</p>`
    },
    {
      id: "a-doctor", title: "Admin: Doctor detail", tab: "a-doctors",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Doctor</b><span style="width:44px"></span></div>
        <div id="aDocDetail"></div>`
    },
    {
      id: "a-add-doc", title: "Admin: Add doctor", tab: "a-doctors",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>New doctor</b><span style="width:44px"></span></div>
        <input class="input" id="docName" placeholder="Full name (e.g. Dr. Sana Ali)">
        <div class="sec-title" style="font-size:15px;margin-top:6px">Speciality</div>
        <div class="pills wrap">${SPECIALITIES.map(([s], i) => `<button class="pill${i ? "" : " on"}" data-select="dspec">${s}</button>`).join("")}</div>
        <div class="row mt" style="gap:10px">
          <input class="input" id="docExp" placeholder="Experience (yrs)" inputmode="numeric" style="flex:1">
          <input class="input" id="docFee" placeholder="Fee (₹)" inputmode="numeric" style="flex:1">
        </div>
        <div class="sec-title" style="font-size:15px;margin-top:6px">Gender</div>
        <div class="seg"><button class="on" data-select="dg">Female</button><button data-select="dg">Male</button></div>
        <button class="btn mt" data-action="saveDoctor">Save Doctor</button>
        <p class="muted center" style="font-size:12.5px;margin-top:12px">New doctors appear right away in the patient app for booking.</p>`
    },
    {
      id: "a-patients", title: "Admin: Patients",
      html: `
        <div class="top-nav"><span style="width:44px"></span><b>Patients</b><button class="icon-btn" data-go="a-add-patient" style="font-size:22px;color:var(--brand)">+</button></div>
        <input class="input" id="aSearch" placeholder="Search by name or phone">
        <div class="muted" style="margin:4px 0 10px" id="aPCount"></div>
        <div id="aPatientList"></div>`
    },
    {
      id: "a-patient", title: "Admin: Patient detail", tab: "a-patients",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Patient</b><span style="width:44px"></span></div>
        <div id="aPatientDetail"></div>`
    },
    {
      id: "a-appts", title: "Admin: All bookings",
      html: `
        <div class="top-nav"><span></span><b>All bookings</b><span></span></div>
        <div class="seg four" style="margin-bottom:10px">
          <button data-select="af" data-action="aStatus" data-f="pending">Pending</button>
          <button data-select="af" data-action="aStatus" data-f="confirmed">Confirmed</button>
          <button data-select="af" data-action="aStatus" data-f="completed">Done</button>
          <button data-select="af" data-action="aStatus" data-f="all">All</button>
        </div>
        <div class="pills" id="aDocFilter" style="margin-bottom:12px"></div>
        <div class="muted" style="margin-bottom:8px" id="aApptCount"></div>
        <div id="aApptList"></div>`
    },
    {
      id: "a-settings", title: "Admin: Settings", tab: "a-home",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Clinic settings</b><span style="width:44px"></span></div>
        <div class="box"><div class="kv"><span>Clinic</span><b>Nova Aesthetic Clinic</b></div><div class="kv"><span>Branch</span><b>${CLINIC.area}</b></div>
          <div class="kv"><span>Phone</span><b>${CLINIC.phone}</b></div><div class="kv"><span>Website</span><b>${CLINIC.web}</b></div></div>
        <div class="list"><button class="list-row" data-go="a-services"><div class="li">💆</div><span>Services & prices</span>›</button></div>
        <div class="list">
          <div class="list-row"><div class="li">🌐</div><span>Online booking</span><button class="toggle on" data-toggle></button></div>
          <div class="list-row"><div class="li">✅</div><span>Auto-confirm bookings</span><button class="toggle" data-toggle></button></div>
          <div class="list-row"><div class="li">💬</div><span>SMS / WhatsApp reminders</span><button class="toggle on" data-toggle></button></div>
        </div>
        <div class="list">
          <button class="list-row" data-toast="Receptionist, nurse and staff accounts"><div class="li">👥</div><span>Staff & roles</span>›</button>
          <button class="list-row" data-toast="Monthly revenue and visit reports"><div class="li">📊</div><span>Reports</span>›</button>
          <button class="list-row" data-toast="Online payments and invoices"><div class="li">💳</div><span>Payments & invoices</span>›</button>
        </div>
        <div class="list">
          <button class="list-row" data-go="role"><div class="li">🔁</div><span>Switch to Patient app</span>›</button>
          <button class="list-row danger" data-go="role"><div class="li" style="background:#FEE2E2;color:#EF4444">⎋</div><span>Log out</span></button>
        </div>`
    },

    /* ================= TREATMENT COURSES ================= */
    {
      id: "p-courses", title: "Patient: Treatments",
      html: `
        <div class="top-nav"><span></span><b>My treatments</b><span></span></div>
        <div id="myCourses"></div>
        <div class="sec-title">Programs at {{name}}</div>
        <div id="programList"></div>`
    },
    {
      id: "p-course", title: "Patient: Course detail", tab: "p-courses",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Treatment</b><span style="width:44px"></span></div>
        <div id="courseDetail"></div>`
    },
    {
      id: "p-pay", title: "Patient: Pay course", tab: "p-courses", className: "has-bar",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Pay for course</b><span style="width:44px"></span></div>
        <div class="box" id="payCourse"></div>
        <div class="sec-title" style="font-size:16px">Amount</div>
        <div class="seg pay-opts" id="payOptions"></div>
        <div class="sec-title" style="font-size:16px">Pay with</div>
        <div class="seg three"><button class="on" data-select="pmode" data-m="UPI">📱 UPI</button><button data-select="pmode" data-m="Card">💳 Card</button><button data-select="pmode" data-m="At clinic">🏥 Clinic</button></div>
        <p class="muted center mt" style="font-size:12.5px">Demo only: no real payment is taken.</p>
        <div class="bottom-bar">
          <div class="total"><small>Amount</small><b id="payTotal"></b></div>
          <button class="btn" style="flex:1" data-action="payNow" id="payBtn">Pay</button>
        </div>`
    },
    {
      id: "a-courses", title: "Admin: Courses",
      html: `
        <div class="top-nav"><span></span><b>Treatment courses</b><span></span></div>
        <div class="stat-grid" id="cStats"></div>
        <div id="cRequests"></div>
        <div class="seg mt" style="margin-bottom:12px">
          <button class="on" data-select="ct" data-action="cTab" data-v="patients">Patients on courses</button>
          <button data-select="ct" data-action="cTab" data-v="programs">Programs</button>
        </div>
        <div id="cList"></div>`
    },
    {
      id: "a-enroll", title: "Admin: Patient course", tab: "a-courses",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Patient course</b><span style="width:44px"></span></div>
        <div id="enrollDetail"></div>`
    },
    {
      id: "a-enroll-new", title: "Admin: Enroll patient", tab: "a-courses",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Start a course</b><span style="width:44px"></span></div>
        <div class="sec-title" style="font-size:15px;margin-top:0">Patient</div>
        <div class="pills wrap" id="enPatients"></div>
        <div class="sec-title" style="font-size:15px">Program</div>
        <div class="pills wrap" id="enPrograms"></div>
        <div class="box mt" id="enInfo"></div>
        <div class="sec-title" style="font-size:15px">Course fee (₹)</div>
        <input class="input" id="enFee" inputmode="numeric">
        <div class="muted" style="font-size:12.5px;margin:-4px 0 4px">Change it for a discount or a custom package.</div>
        <div class="sec-title" style="font-size:15px">Payment plan</div>
        <div class="seg"><button data-action="enPlan" data-v="monthly">Monthly installments</button><button data-action="enPlan" data-v="full">Full payment</button></div>
        <div class="sec-title" style="font-size:15px">Paid today (₹)</div>
        <input class="input" id="enFirst" inputmode="numeric">
        <div class="muted" style="font-size:12.5px;margin:-4px 0 4px" id="enFirstHint"></div>
        <button class="btn mt" data-action="saveEnroll">Start Course</button>`
    },
    {
      id: "a-program-new", title: "Admin: New program", tab: "a-courses",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>New program</b><span style="width:44px"></span></div>
        <input class="input" id="progName" placeholder="Program name (e.g. Hair Regrowth Program)">
        <div class="sec-title" style="font-size:15px;margin-top:4px">Icon</div>
        <div class="pills wrap">${["✨", "💆", "🦷", "🦵", "❤️", "🧘", "👶", "💊"].map((x, i) => `<button class="pill${i ? "" : " on"}" data-select="pe">${x}</button>`).join("")}</div>
        <div class="sec-title" style="font-size:15px">Doctor</div>
        <div class="pills wrap" id="progDocs"></div>
        <div class="row mt" style="gap:10px">
          <input class="input" id="progMonths" placeholder="Months" inputmode="numeric" style="flex:1">
          <input class="input" id="progPrice" placeholder="Course fee (₹)" inputmode="numeric" style="flex:1.4">
        </div>
        <div class="sec-title" style="font-size:15px;margin-top:4px">Visits per month</div>
        <div class="seg four">${[1, 2, 3, 4].map((n, i) => `<button class="${i ? "" : "on"}" data-select="pp" data-n="${n}">${n}×</button>`).join("")}</div>
        <input class="input mt" id="progDesc" placeholder="Short description (optional)">
        <button class="btn mt" data-action="saveProgram">Save Program</button>`
    },
  ],

  /* ---------------- client-only styles ---------------- */
  css: `
    .icon-btn{position:relative}
    .nova-logo{width:210px;max-width:80%;height:auto;display:block}
    .nova-logo.white{filter:brightness(0) invert(1);animation:pop 1s ease}
    .splash p{text-align:center;padding:0 30px;margin-top:16px}
    .mr-row.off{opacity:.55}
    .pw{position:relative}.pw .input{padding-right:52px}
    .pw button{position:absolute;right:8px;top:7px;width:40px;height:40px;border-radius:10px;font-size:18px}
    .cred{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:#F8FAFC;border:1.5px solid transparent;border-radius:14px;padding:9px 12px;margin-bottom:8px}
    .cred.on{border-color:var(--brand);background:color-mix(in srgb,var(--brand) 8%,#fff)}
    .cred b{display:block;font-size:14px}.cred small{font-size:12.5px;color:var(--app-muted)}
    .mr-row{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#fff;border-radius:16px;padding:12px 14px;margin-bottom:10px;box-shadow:0 2px 10px rgba(0,0,0,.04)}
    .mr-row .mid{flex:1;min-width:0}.mr-row b{display:block;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .mr-row small{display:block;font-size:12px;color:var(--app-muted);margin-top:2px}
    .mr-ic{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;font-size:21px;flex:none;background:color-mix(in srgb,var(--brand) 12%,#fff)}
    .st-normal{background:#DCFCE7;color:#15803D}.st-review{background:#FEF3C7;color:#B45309}
    .rx-paper{background:#fff;border-radius:18px;padding:16px;box-shadow:0 2px 10px rgba(0,0,0,.05)}
    .rx-head{display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;margin-bottom:6px;border-bottom:2px solid var(--brand)}
    .rx-head b{display:block;font-size:17px;color:var(--brand)}.rx-head small{font-size:12.5px;color:var(--app-muted)}
    .rx-sym{font-size:30px;font-weight:700;color:var(--brand)}
    .med{display:flex;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid #F1F5F9}
    .med b{display:block;font-size:14px}.med small{display:block;font-size:12px;color:var(--app-muted);margin-top:2px}
    .med-n{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:700;flex:none;background:color-mix(in srgb,var(--brand) 14%,#fff);color:var(--brand)}
    .med .when{font-size:12px;font-weight:700;color:var(--brand);background:color-mix(in srgb,var(--brand) 10%,#fff);padding:4px 8px;border-radius:8px}
    .advice{background:#FFFBEB;border-radius:14px;padding:12px;font-size:13.5px;margin-top:12px}.advice small{display:block;font-weight:700;color:#B45309;margin-bottom:4px}
    b.flag{color:#DC2626}
    .nbadge{position:absolute;top:4px;right:4px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#EF4444;color:#fff;font-size:11px;font-style:normal;font-weight:700;display:grid;place-items:center;border:2px solid #fff}
    .notif.unread{box-shadow:inset 3px 0 0 var(--brand)}
    .notif.unread b::after{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--brand);margin-left:6px;vertical-align:middle}
    .page.has-bar{padding-bottom:130px}
    .course-card,.program{background:#fff;border-radius:18px;padding:14px;margin-bottom:10px;box-shadow:0 2px 10px rgba(0,0,0,.04);cursor:pointer}
    .c-ic{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;font-size:24px;background:color-mix(in srgb,var(--brand) 12%,#fff);flex:none}
    .c-ic.big{width:84px;height:84px;font-size:44px;border-radius:24px;margin:0 auto 12px}
    .course-card .mid,.program .mid,.course-strip .mid{flex:1;min-width:0}
    .course-card .mid b,.program .mid b,.course-strip .mid b{display:block;font-size:15px}
    .prog{margin-top:12px}
    .prog .row{font-size:12.5px;color:var(--app-muted);margin-bottom:6px}
    .prog .row b{color:var(--app-text);font-size:13px}
    .bar{height:8px;border-radius:4px;background:#EEF0F4;overflow:hidden;margin-top:6px}
    .bar i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,var(--brand),var(--brand-2))}
    .bar.pay i{background:linear-gradient(90deg,#16A34A,#4ADE80)}
    .tags{display:flex;gap:6px;flex-wrap:wrap}
    .tags span{font-size:11.5px;font-weight:600;padding:5px 9px;border-radius:999px;background:var(--app-bg)}
    .course-hero{background:#fff;border-radius:24px;padding:20px;text-align:center}
    .course-strip{display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:#fff;border-radius:18px;padding:12px;box-shadow:0 2px 10px rgba(0,0,0,.04)}
    .sessions{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}
    .sess{height:38px;border-radius:12px;background:#fff;display:grid;place-items:center;font-size:13px;font-weight:600;color:var(--app-muted);border:1.5px dashed #E5E7EB}
    .sess.done{background:var(--brand);color:#fff;border:1.5px solid var(--brand)}
    .sess.booked{border:1.5px solid var(--brand);color:var(--brand);background:color-mix(in srgb,var(--brand) 8%,#fff)}
    .st-requested{background:#FEF3C7;color:#B45309}
    .st-active{background:#DCFCE7;color:#15803D}
    .stepper{display:flex;gap:8px}
    .stepper button{width:40px;height:40px;border-radius:12px;background:var(--app-bg);font-size:20px;font-weight:700}
    .seg.three{grid-template-columns:repeat(3,1fr)}
    .seg.three button{padding:12px 4px;font-size:13px}
    .seg button:disabled{opacity:.4;pointer-events:none}
    .pay-opts button{line-height:1.5;font-size:13px;font-weight:500}
    .pay-opts b{font-size:17px}
    #cStats .stat b{font-size:16px}
    .stat-grid.two{grid-template-columns:1fr 1fr}
    .stat .of{font-size:15px;color:var(--app-muted);font-weight:600}
    .revenue{display:flex;justify-content:space-between;align-items:center;background:#0F172A;color:#fff;border-radius:18px;padding:16px 18px}
    .revenue small{display:block;opacity:.7;font-size:12px}
    .revenue b{font-size:24px}
    .revenue .up{background:rgba(74,222,128,.15);color:#4ADE80;font-size:12px;font-weight:600;padding:5px 10px;border-radius:999px}
    .quick{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
    .quick button{background:#fff;border-radius:16px;padding:12px 6px;font-size:12.5px;font-weight:600;display:flex;flex-direction:column;align-items:center;gap:6px}
    .quick span{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;font-size:19px;background:color-mix(in srgb,var(--brand) 12%,#fff)}
    .doc-row.off{opacity:.6}
    .count-chip{font-size:12px;font-weight:600;color:var(--brand);background:color-mix(in srgb,var(--brand) 10%,#fff);padding:5px 10px;border-radius:999px;flex:none}
    .pills.wrap{flex-wrap:wrap;overflow:visible;margin:0;padding:0;gap:8px}
    .seg.four{grid-template-columns:repeat(4,1fr);gap:6px}
    .seg.four button{padding:10px 4px;font-size:12.5px}
    .total{min-width:0}
    .total small{display:block;color:var(--app-muted);font-size:12px}
    .total b{display:block;font-size:20px;white-space:nowrap}
    .bottom-bar .btn{white-space:nowrap}
    .role-card{display:flex;gap:14px;align-items:center;width:100%;text-align:left;background:#fff;border-radius:20px;padding:16px;margin-top:12px;border:1.5px solid #E5E7EB;transition:.15s}
    .role-card:active{transform:scale(.98);border-color:var(--brand)}
    .role-card .ri{width:54px;height:54px;border-radius:16px;font-size:28px;display:grid;place-items:center;background:color-mix(in srgb,var(--brand) 12%,#fff);flex:none}
    .role-card b{display:block;font-size:16px}
    .role-card small{color:var(--app-muted);font-size:13px}
    .role-card div:nth-child(2){flex:1}
    .chev{font-size:22px;color:var(--app-muted)}
    .next-card{border-radius:22px;padding:18px;color:#fff;background:linear-gradient(135deg,var(--brand),var(--brand-2));width:100%;text-align:left}
    .next-card .doc{display:flex;gap:12px;align-items:center}
    .next-card .doc-av{background:rgba(255,255,255,.25)}
    .next-card small{opacity:.85}
    .next-card .when{display:flex;gap:10px;margin-top:14px;background:rgba(255,255,255,.18);border-radius:14px;padding:10px 12px;font-size:13px;font-weight:600;justify-content:space-between}
    .doc-row{display:flex;gap:12px;align-items:center;background:#fff;border-radius:18px;padding:12px;width:100%;text-align:left;margin-bottom:10px;box-shadow:0 2px 10px rgba(0,0,0,.04)}
    .doc-row:active{transform:scale(.98)}
    .doc-av{width:58px;height:58px;border-radius:16px;font-size:30px;display:grid;place-items:center;flex:none}
    .doc-row .mid{flex:1}
    .doc-row b{display:block;font-size:15px}
    .rating{font-size:12px;color:#D97706;font-weight:600}
    .fee{color:var(--brand);font-weight:700;font-size:14px}
    .doc-hero{background:#fff;border-radius:24px;padding:20px;text-align:center}
    .doc-hero .doc-av{width:96px;height:96px;font-size:52px;border-radius:28px;margin:0 auto 12px}
    .days{display:flex;gap:8px;overflow-x:auto;margin:0 -20px;padding:0 20px;scrollbar-width:none}
    .days::-webkit-scrollbar{display:none}
    .day{flex:none;width:58px;padding:10px 0;border-radius:16px;background:#fff;text-align:center;border:1.5px solid transparent}
    .day small{display:block;font-size:11px;color:var(--app-muted);font-weight:500}
    .day b{font-size:18px}
    .day.on{background:var(--brand);color:#fff}
    .day.on small{color:rgba(255,255,255,.85)}
    .slots{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
    .slot{padding:11px 0;border-radius:12px;background:#fff;font-size:13px;font-weight:600;border:1.5px solid transparent}
    .slot.on{background:var(--brand);color:#fff}
    .slot.off{opacity:.35;text-decoration:line-through;pointer-events:none}
    .seg{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    .seg button{padding:12px;border-radius:14px;background:#fff;font-weight:600;font-size:14px;border:1.5px solid transparent}
    .seg button.on{border-color:var(--brand);color:var(--brand);background:color-mix(in srgb,var(--brand) 8%,#fff)}
    .appt{display:flex;gap:12px;align-items:center;background:#fff;border-radius:18px;padding:12px;margin-bottom:10px;width:100%;text-align:left;box-shadow:0 2px 10px rgba(0,0,0,.04)}
    .date-box{width:52px;flex:none;border-radius:14px;padding:8px 0;text-align:center;background:color-mix(in srgb,var(--brand) 12%,#fff);color:var(--brand)}
    .date-box b{display:block;font-size:18px;line-height:1.1}
    .date-box small{font-size:10.5px;font-weight:700;text-transform:uppercase}
    .appt .mid{flex:1;min-width:0}
    .appt .mid b{display:block;font-size:14px}
    .appt .mid div{font-size:12.5px;color:var(--app-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .appt-wrap{background:#fff;border-radius:18px;margin-bottom:10px;box-shadow:0 2px 10px rgba(0,0,0,.04)}
    .appt-wrap .appt{box-shadow:none;margin:0}
    .appt-wrap .acts{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 12px 12px}
    .st{font-size:11px;font-weight:600;padding:4px 9px;border-radius:999px;flex:none;text-transform:capitalize}
    .st-pending{background:#FEF3C7;color:#B45309}
    .st-confirmed{background:#DCFCE7;color:#15803D}
    .st-completed{background:#E0E7FF;color:#4338CA}
    .st-cancelled,.st-declined{background:#FEE2E2;color:#B91C1C}
    .act-ok,.act-no{border-radius:12px;padding:10px;font-weight:600;font-size:14px}
    .act-ok{background:var(--brand);color:#fff}
    .act-no{background:#F3F4F6;color:var(--app-text)}
    .stat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
    .stat{background:#fff;border-radius:18px;padding:14px;text-align:left}
    .stat b{font-size:24px;display:block}
    .stat small{color:var(--app-muted);font-size:12px}
    .stat.hl{background:linear-gradient(135deg,var(--brand),var(--brand-2));color:#fff}
    .stat.hl small{color:rgba(255,255,255,.85)}
    .info-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
    .info{background:#fff;border-radius:16px;padding:12px;min-width:0}
    .info small{font-size:11px;color:var(--app-muted);display:block;margin-bottom:2px}
    .info b{font-size:14px;display:block;overflow-wrap:anywhere}
    .info.wide{grid-column:span 3}
    .kv{display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid var(--app-line);font-size:14px}
    .kv:last-child{border:none}
    .kv span{color:var(--app-muted)}
    .kv b{text-align:right}
    .tl-item{position:relative;padding:0 0 16px 20px;border-left:2px solid color-mix(in srgb,var(--brand) 25%,#fff);margin-left:6px}
    .tl-item:last-child{padding-bottom:0}
    .tl-item::before{content:"";position:absolute;left:-7px;top:2px;width:12px;height:12px;border-radius:50%;background:var(--brand)}
    .tl-item small{color:var(--app-muted);font-size:12px}
    .tl-item b{display:block;font-size:14px;margin:2px 0}
    .tl-item p{font-size:13px;color:var(--app-muted);line-height:1.45}
    textarea.input{min-height:80px;resize:none;font-family:inherit}
    .pt-head{display:flex;gap:14px;align-items:center;background:#fff;border-radius:20px;padding:16px;margin-bottom:12px;width:100%;text-align:left}
    .pt-head .avatar{width:56px;height:56px;font-size:20px}
    .pt-head b{font-size:17px;display:block}`,

  /* ---------------- start / restart ---------------- */
  init(api) {
    api.state = {
      doctors: DOCTORS.map(d => ({ ...d, active: true })),
      patients: PATIENTS.map(p => ({ ...p, history: p.history.map(h => ({ ...h })) })),
      appts: APPOINTMENTS.map(a => ({ ...a })),
      role: "patient",                                   // set on the role screen: patient / doctor / admin
      spec: "all", pFilter: "upcoming", aStatus: "pending", aDoc: "all",
      docId: "d1", aDocId: "d1", apptId: null, patientId: null,
      book: null, lastBooking: null,
      courses: COURSES.map(c => ({ ...c })),
      enrolls: ENROLLMENTS.map(e => ({ ...e, payments: e.payments.map(x => ({ ...x })) })),
      enrollId: null, payFull: false, cTab: "patients", newEnroll: null,
      npCourse: { cid: null, plan: "monthly" },
      me: null, notifs: NOTIFS.map(n => ({ ...n })),
      rxs: PRESCRIPTIONS.map(r => ({ ...r, meds: r.meds.map(m => ({ ...m })) })),
      recs: RECORDS.map(r => ({ ...r, items: r.items.map(i => [...i]) })),
      rxId: null, recId: null, rxDraft: null, recDraft: null,
      services: SERVICES.map(x => ({ ...x })), svcId: null, svcCat: "all", asvcCat: "all", svcDraft: null,
    };
    const npFee = api.$("#npFee");                       // add-patient form: same for the optional course
    npFee.oninput = () => { const n = api.state.npCourse; if (!n.cid) return; const c = course(api, n.cid), f = +npFee.value || c.price;
      api.$("#npPaid").value = n.plan === "full" ? f : Math.round(f / c.months); R["a-add-patient"](api); };
    const fee = api.$("#enFee");                         // enroll form: changing the fee updates the first payment
    fee.oninput = () => { const n = api.state.newEnroll; if (!n) return; const c = course(api, n.cid), f = +fee.value || c.price;
      api.$("#enFirst").value = n.plan === "full" ? f : Math.round(f / c.months); R["a-enroll-new"](api); };
    [["#aSearch", "a-patients"], ["#svcSearch", "p-services"], ["#asvcSearch", "a-services"]].forEach(([sel, screen]) => {
      const s = api.$(sel); s.value = ""; s.oninput = () => R[screen](api);
    });
    updateBadge(api);
  },

  onShow(id, api) { R[id]?.(api); },

  /* ---------------- buttons with data-action ---------------- */
  actions: {
    /* patient */
    spec(el, api)     { api.state.spec = el.dataset.g; R["p-home"](api); },
    openDoctor(el, api) { api.state.docId = el.dataset.id; api.go("p-doctor"); },
    openServices(el, api) { api.state.svcCat = api.state.spec || "all"; api.$("#svcSearch").value = ""; api.go("p-services"); },
    svcCat(el, api)  { api.state.svcCat = el.dataset.g; R["p-services"](api); },
    openService(el, api) { api.state.svcId = el.dataset.id; api.go("p-service"); },
    bookService(el, api) {
      const x = service(api, api.state.svcId), d = doctor(api, x.did);
      if (!d.active) return api.toast(`${d.name} is on leave right now`);
      api.state.docId = x.did; api.app.actions.startBooking(el, api);
      api.state.book.sid = x.id; api.$("#bookReason").value = x.name;
    },
    asvcCat(el, api) { api.state.asvcCat = el.dataset.g; R["a-services"](api); },
    newService(el, api) {
      const cat = api.state.asvcCat === "all" ? "skin" : api.state.asvcCat;
      api.state.svcDraft = { id: null, cat, did: (api.state.doctors.find(d => (d.groups || [d.group]).includes(cat)) || api.state.doctors[0]).id, active: true };
      ["#sveName", "#svePrice", "#sveMins", "#sveDesc"].forEach(id => api.$(id).value = "");
      api.go("a-service-edit");
    },
    editService(el, api) {
      const x = service(api, el.dataset.id); api.state.svcDraft = { id: x.id, cat: x.cat, did: x.did, active: x.active };
      api.$("#sveName").value = x.name; api.$("#svePrice").value = x.price; api.$("#sveMins").value = x.mins; api.$("#sveDesc").value = x.desc;
      api.go("a-service-edit");
    },
    sveCat(el, api)    { api.state.svcDraft.cat = el.dataset.g; R["a-service-edit"](api); },
    sveDoc(el, api)    { api.state.svcDraft.did = el.dataset.id; R["a-service-edit"](api); },
    sveActive(el, api) { api.state.svcDraft.active = !api.state.svcDraft.active; R["a-service-edit"](api); },
    saveService(el, api) {
      const x = api.state.svcDraft, name = api.$("#sveName").value.trim();
      if (!name) return api.toast("Enter the service name");
      const data = { name, cat: x.cat, did: x.did, active: x.active, price: Math.max(0, Math.round(+api.$("#svePrice").value) || 0),
                     mins: Math.round(+api.$("#sveMins").value) || 60, desc: api.$("#sveDesc").value.trim() || `${name} at Nova Aesthetic Clinic.` };
      if (x.id) Object.assign(service(api, x.id), data); else api.state.services.push({ id: "s" + Date.now(), ...data });
      api.toast(x.id ? "Service updated ✓" : `${name} added ✓ Patients can book it now`);
      api.back();
    },
    startBooking(el, api) {
      api.state.book = { did: api.state.docId, d: 0, time: null, type: "Clinic", reschedId: null, pid: api.state.me, admin: false };
      api.$("#bookReason").value = "";
      api.$$('[data-select="vtype"]').forEach((b, i) => b.classList.toggle("on", i === 0));
      api.go("p-book");
    },
    pickDay(el, api)  { api.state.book.d = +el.dataset.d; api.state.book.time = null; R["p-book"](api); },
    pickTime(el, api) { api.state.book.time = el.dataset.t; R["p-book"](api); },
    vtype(el, api)    { api.state.book.type = el.dataset.t; },
    /* reschedule = same picker as booking, pre-filled with the current appointment */
    pReschedule(el, api) {
      const a = appt(api, el.dataset.id);
      api.state.book = { did: a.did, d: Math.max(0, a.d), time: null, type: a.type, reschedId: a.id, pid: a.pid, admin: false };
      api.$("#bookReason").value = a.reason;
      api.$$('[data-select="vtype"]').forEach(btn => btn.classList.toggle("on", btn.dataset.t === a.type));
      api.go("p-book");
    },
    book(el, api) {
      const b = api.state.book;
      if (!b.time) return api.toast("Please pick a time slot");
      if (b.reschedId) {                                   // move the existing appointment
        const a = appt(api, b.reschedId);
        if (a.d === b.d && a.time === b.time) return api.toast("Pick a different date or time");
        Object.assign(a, { d: b.d, time: b.time, type: b.type, status: "pending", moved: true,
                           reason: api.$("#bookReason").value.trim() || a.reason });
        api.state.lastBooking = a; updateBadge(api); return api.go("p-booked");
      }
      const a = { id: "a" + Date.now(), pid: b.pid, did: b.did, d: b.d, time: b.time, type: b.type, eid: b.eid, sid: b.sid,
                  reason: api.$("#bookReason").value.trim() || "General consultation",
                  status: b.admin ? "confirmed" : "pending" };          // admin bookings are confirmed straight away
      api.state.appts.push(a); api.state.lastBooking = a; updateBadge(api);
      if (b.admin) {
        notify(api, a.pid, "📅", "New appointment scheduled", `The clinic booked you with ${doctor(api, a.did).name} · ${dayLabel(a.d)}, ${a.time}.`, "p-appts");
        api.toast(`Booked & confirmed · ${patient(api, a.pid).name} notified`); return api.back();
      }
      api.go("p-booked");
    },
    pFilter(el, api)  { api.state.pFilter = el.dataset.f; R["p-appts"](api); },
    cancel(el, api)   { setStatus(api, el.dataset.id, "cancelled"); api.toast("Appointment cancelled"); R[api.current]?.(api); },

    /* appointments & patient records (used by the admin) */
    openAppt(el, api) { api.state.apptId = el.dataset.id; api.go("a-appt"); },
    accept(el, api)   { const a = setStatus(api, el.dataset.id, "confirmed");
      notify(api, a.pid, "✅", "Appointment confirmed", `${doctor(api, a.did).name} · ${dayLabel(a.d)} at ${a.time}`, "p-appts");
      api.toast(`Confirmed ✓ ${patient(api, a.pid).name} notified`); R[api.current]?.(api); },
    decline(el, api)  { const a = setStatus(api, el.dataset.id, "declined");
      notify(api, a.pid, "❌", "Appointment declined", `${doctor(api, a.did).name} can't see you ${dayLabel(a.d)}, ${a.time}. Please book another time.`, "p-appts");
      api.toast("Request declined"); R[api.current]?.(api); },
    complete(el, api) {
      const a = setStatus(api, el.dataset.id, "completed");
      patient(api, a.pid).history.unshift({ d: 0, reason: a.reason, note: "Consultation completed." });
      const e = a.eid && enrollment(api, a.eid);           // a course session → count it on the course
      if (e) { const t = totalSessions(course(api, e.cid)); e.done = Math.min(t, e.done + 1); if (e.done === t) e.status = "completed"; }
      api.toast("Marked as completed"); R[api.current]?.(api);
    },
    reschedule(el, api) { api.toast("Reschedule: pick a new date and time"); },
    openPatient(el, api) { api.state.patientId = el.dataset.id; api.state.showPass = false; api.go("a-patient"); },
    savePatient(el, api) {
      const v = id => api.$(id).value.trim();
      if (!v("#nName")) return api.toast("Please enter the patient's name");
      const p = { id: "p" + Date.now(), name: v("#nName"), age: +v("#nAge") || "—", phone: v("#nPhone") || "—",
                  gender: api.$('[data-select="ng"].on').textContent, blood: api.$('[data-select="nb"].on').textContent,
                  allergies: v("#nAllergy") || "None", conditions: v("#nCond") || "None", history: [], ...newLogin(api, v("#nName")) };
      api.state.patients.unshift(p);
      const n = api.state.npCourse, c = n.cid && course(api, n.cid);
      if (c) {                                            // optional course chosen on the form: enroll straight away
        const fee = Math.round(+api.$("#npFee").value) || c.price;
        const paid = Math.min(fee, Math.max(0, Math.round(+api.$("#npPaid").value) || 0));
        api.state.enrolls.push({ id: "e" + Date.now(), pid: p.id, cid: c.id, start: 0, done: 0, price: fee, plan: n.plan,
          status: "active", payments: paid ? [{ d: 0, amount: paid, mode: "Cash" }] : [] });
        notify(api, p.id, "✨", "Treatment course started", `You are enrolled in ${c.name} (${money(fee)}).`, "e:" + api.state.enrolls.at(-1).id);
      }
      ["#nName", "#nAge", "#nPhone", "#nAllergy", "#nCond", "#npFee", "#npPaid"].forEach(id => api.$(id).value = "");
      api.state.npCourse = { cid: null, plan: "monthly" };
      api.state.showPass = true;
      api.toast(`${p.name} added · login: ${p.user} / ${p.pass}`); api.state.patientId = p.id;
      api.back(); api.go("a-patient");                    // leave the form, so Back returns to the list
    },

    /* clinic admin */
    setRole(el, api)  { api.state.role = el.dataset.r; },
    lFill(el, api) {
      const p = patient(api, el.dataset.id);
      api.$("#lUser").value = p.user; api.$("#lPass").value = p.pass;
      api.$$("#lPatients .cred").forEach(b => b.classList.toggle("on", b === el));
    },
    pLogin(el, api) {
      const user = api.$("#lUser").value.trim().toLowerCase(), pass = api.$("#lPass").value;
      if (!user || !pass) return api.toast("Enter your username and password");
      const p = api.state.patients.find(x => x.user === user);
      if (!p || p.pass !== pass) return api.toast("Wrong username or password");
      api.state.me = p.id; api.$("#lUser").value = ""; api.$("#lPass").value = "";
      api.$("#lPass").type = "password";
      const unread = api.state.notifs.filter(n => n.pid === p.id && !n.read).length;
      api.toast(unread ? `Welcome ${p.name.split(" ")[0]} · ${unread} new notification${unread > 1 ? "s" : ""}` : `Welcome ${p.name.split(" ")[0]}`);
      api.go("p-home");
    },
    pwEye(el, api) { const i = api.$("#" + el.dataset.for); i.type = i.type === "password" ? "text" : "password"; el.textContent = i.type === "password" ? "👁" : "🙈"; },
    showPass(el, api) { api.state.showPass = !api.state.showPass; R["a-patient"](api); },
    resetPass(el, api) {
      const p = patient(api, el.dataset.id); p.pass = newLogin(api, p.name).pass; api.state.showPass = true;
      api.toast(`New password for ${p.name.split(" ")[0]}: ${p.pass}`); R["a-patient"](api);
    },
    pLogout(el, api) { api.state.me = null; updateBell(api); },
    openRx(el, api)  { api.state.rxId = el.dataset.id; api.go("rx"); },
    openRec(el, api) { api.state.recId = el.dataset.id; api.go("record"); },
    startRx(el, api) {
      const did = el.dataset.did || (api.state.doctors.find(d => d.active) || api.state.doctors[0]).id;
      api.state.rxDraft = { pid: el.dataset.pid, did, when: "1-0-1", meds: [] };
      ["#rxDiag", "#rxAdvice", "#mName", "#mDose", "#mDays", "#mNote"].forEach(id => api.$(id).value = "");
      api.go("a-rx-new");
    },
    rxDoc(el, api)  { api.state.rxDraft.did = el.dataset.id; R["a-rx-new"](api); },
    rxWhen(el, api) { api.state.rxDraft.when = el.dataset.v; R["a-rx-new"](api); },
    addMed(el, api) {
      const v = id => api.$(id).value.trim();
      if (!v("#mName")) return api.toast("Enter the medicine name");
      api.state.rxDraft.meds.push({ name: v("#mName"), dose: v("#mDose") || "1 tablet", when: api.state.rxDraft.when,
                                    days: Math.round(+v("#mDays")) || 5, note: v("#mNote") });
      ["#mName", "#mDose", "#mDays", "#mNote"].forEach(id => api.$(id).value = "");
      R["a-rx-new"](api);
    },
    delMed(el, api) { api.state.rxDraft.meds.splice(+el.dataset.i, 1); R["a-rx-new"](api); },
    saveRx(el, api) {
      const x = api.state.rxDraft, diag = api.$("#rxDiag").value.trim();
      if (api.$("#mName").value.trim()) api.app.actions.addMed(el, api);  // medicine typed but not added yet
      if (!diag) return api.toast("Enter the diagnosis");
      if (!x.meds.length) return api.toast("Add at least one medicine");
      const rx = { id: "rx" + Date.now(), pid: x.pid, did: x.did, d: 0, diagnosis: diag, advice: api.$("#rxAdvice").value.trim(), meds: x.meds };
      api.state.rxs.push(rx); api.state.rxId = rx.id;
      notify(api, x.pid, "💊", "New prescription", `${doctor(api, x.did).name} added a prescription for ${diag}.`, "rx:" + rx.id);
      api.toast(`Prescription sent · ${patient(api, x.pid).name} notified`);
      api.back(); api.go("rx");                            // leave the form, so Back returns to where you came from
    },
    startRec(el, api) {
      api.state.recDraft = { pid: el.dataset.pid, type: "Blood test", status: "normal", file: false };
      ["#recTitle", "#recItems", "#recNote"].forEach(id => api.$(id).value = "");
      api.go("a-record-new");
    },
    recType(el, api)   { api.state.recDraft.type = el.dataset.v; R["a-record-new"](api); },
    recStatus(el, api) { api.state.recDraft.status = el.dataset.v; R["a-record-new"](api); },
    recFile(el, api)   { const x = api.state.recDraft; x.file = !x.file; if (x.file) api.toast("Demo: file attached"); R["a-record-new"](api); },
    saveRec(el, api) {
      const x = api.state.recDraft, title = api.$("#recTitle").value.trim();
      if (!title) return api.toast("Enter the report name");
      const items = api.$("#recItems").value.split("\n").map(l => l.trim()).filter(Boolean)
        .map(l => { const i = l.indexOf(":"); return i > 0 ? [l.slice(0, i).trim(), l.slice(i + 1).trim(), ""] : ["Result", l, ""]; });
      const r = { id: "r" + Date.now(), pid: x.pid, d: 0, type: x.type, icon: REC_TYPES.find(t => t[0] === x.type)[1], title,
                  status: x.status, items, note: api.$("#recNote").value.trim(), file: x.file };
      api.state.recs.push(r); api.state.recId = r.id;
      notify(api, x.pid, r.icon, "New report ready", `Your ${title} report is ready${x.status === "review" ? ". The doctor wants to review it with you" : ""}.`, "rec:" + r.id);
      api.toast(`Report saved · ${patient(api, x.pid).name} notified`);
      api.back(); api.go("record");
    },
    openNotif(el, api) {
      const n = api.state.notifs.find(x => x.id === el.dataset.id);
      if (n?.go?.startsWith("rx:"))  { api.state.rxId = n.go.slice(3);  return api.go("rx"); }
      if (n?.go?.startsWith("rec:")) { api.state.recId = n.go.slice(4); return api.go("record"); }
      if (n?.go?.startsWith("e:")) { api.state.enrollId = n.go.slice(2); return api.go("p-course"); }
      if (n?.go) api.go(n.go);
    },
    aStatus(el, api)  { api.state.aStatus = el.dataset.f; if (api.current === "a-appts") R["a-appts"](api); },
    aDoc(el, api)     { api.state.aDoc = el.dataset.id; R["a-appts"](api); },
    openADoc(el, api) { api.state.aDocId = el.dataset.id; api.go("a-doctor"); },
    toggleDoc(el, api) {
      const d = doctor(api, el.dataset.id); d.active = !d.active;
      api.toast(d.active ? `${d.name} is available for bookings` : `${d.name} marked on leave`);
      R[api.current]?.(api);
    },
    saveDoctor(el, api) {
      const name = api.$("#docName").value.trim();
      if (!name) return api.toast("Please enter the doctor's name");
      const spec = api.$('[data-select="dspec"].on').textContent, female = api.$('[data-select="dg"].on').textContent === "Female";
      const n = api.state.doctors.length;
      api.state.doctors.push({ id: "d" + Date.now(), name: /^dr\.?\s/i.test(name) ? name : "Dr. " + name, spec,
        group: SPECIALITIES.find(s => s[0] === spec)[1], exp: +api.$("#docExp").value || 1, fee: +api.$("#docFee").value || 500,
        rating: 5.0, patients: "New", emoji: female ? "👩‍⚕️" : "👨‍⚕️", bg: AVATAR_BG[n % AVATAR_BG.length], active: true,
        about: `${spec} at Nova Aesthetic Clinic, ${CLINIC.area}.` });
      ["#docName", "#docExp", "#docFee"].forEach(id => api.$(id).value = "");
      api.toast(`${name} added to the clinic`); api.back();
    },
    /* admin books for a patient: same booking screen, with a doctor picker */
    aBook(el, api) {
      const first = api.state.doctors.find(d => d.active);
      if (!first) return api.toast("No doctor is available");
      api.state.book = { did: first.id, d: 0, time: null, type: "Clinic", reschedId: null, pid: api.state.patientId, admin: true };
      api.$("#bookReason").value = "";
      api.$$('[data-select="vtype"]').forEach((b, i) => b.classList.toggle("on", i === 0));
      api.go("p-book");
    },
    pickDoc(el, api) { api.state.book.did = el.dataset.id; api.state.book.time = null; R["p-book"](api); },

    /* ---------- treatment courses ---------- */
    openMyCourse(el, api) { api.state.enrollId = el.dataset.id; api.go("p-course"); },
    openEnroll(el, api)   { api.state.enrollId = el.dataset.id; api.go("a-enroll"); },
    joinCourse(el, api) {
      const c = course(api, el.dataset.id);
      api.state.enrolls.push({ id: "e" + Date.now(), pid: api.state.me, cid: c.id, start: 0, done: 0, price: c.price,
                               plan: "monthly", status: "requested", payments: [] });
      updateBadge(api); api.toast("Request sent to the clinic ✓"); R["p-courses"](api);
    },
    bookCourse(el, api)  { startCourseBooking(api, el.dataset.id, false); },
    aBookCourse(el, api) { startCourseBooking(api, el.dataset.id, true); },
    payStart(el, api) { api.state.enrollId = el.dataset.id; api.state.payFull = false; api.go("p-pay"); },
    payOpt(el, api)   { api.state.payFull = el.dataset.v === "full"; R["p-pay"](api); },
    payNow(el, api) {
      const e = enrollment(api, api.state.enrollId), amt = api.state.payFull ? dueOf(e) : installment(api, e);
      e.payments.push({ d: 0, amount: amt, mode: api.$('[data-select="pmode"].on').dataset.m });
      api.toast(`Payment of ${money(amt)} received ✓`); api.back();
    },
    approveEnroll(el, api) { const e = enrollment(api, el.dataset.id); e.status = "active"; e.start = 0; updateBadge(api);
                             notify(api, e.pid, "✨", "Course approved", `Your ${course(api, e.cid).name} has started.`, "e:" + e.id);
                             api.toast(`${patient(api, e.pid).name} started ${course(api, e.cid).name}`); R[api.current]?.(api); },
    declineEnroll(el, api) { enrollment(api, el.dataset.id).status = "declined"; updateBadge(api); api.toast("Request declined"); R[api.current]?.(api); },
    sessPlus(el, api) {
      const e = enrollment(api, el.dataset.id), t = totalSessions(course(api, e.cid));
      if (e.done >= t) return api.toast("All sessions are done");
      e.done++; if (e.done === t) { e.status = "completed"; api.toast("All sessions done, course completed 🎉"); } else api.toast(`Session ${e.done} marked done`);
      R[api.current]?.(api);
    },
    sessMinus(el, api) { const e = enrollment(api, el.dataset.id); if (e.done > 0) e.done--; if (e.status === "completed") e.status = "active"; R[api.current]?.(api); },
    endCourse(el, api) { enrollment(api, el.dataset.id).status = "completed"; api.toast("Course marked completed"); R[api.current]?.(api); },
    addPayment(el, api) {
      const e = enrollment(api, el.dataset.id), amt = Math.round(+api.$("#payAmt").value);
      if (!(amt > 0)) return api.toast("Enter an amount");
      const paid = Math.min(amt, dueOf(e));               // never more than the balance due
      e.payments.push({ d: 0, amount: paid, mode: api.$('[data-select="pm"].on').textContent });
      notify(api, e.pid, "💳", "Payment received", `${money(paid)} received for ${course(api, e.cid).name}. Balance ${money(dueOf(e))}.`, "e:" + e.id);
      api.toast(`${money(paid)} payment saved ✓`);
      R[api.current]?.(api);
    },
    npPick(el, api) {
      const n = api.state.npCourse; n.cid = el.dataset.id || null;
      const c = n.cid && course(api, n.cid);
      if (c) { api.$("#npFee").value = c.price; api.$("#npPaid").value = n.plan === "full" ? c.price : Math.round(c.price / c.months); }
      R["a-add-patient"](api);
    },
    npPlan(el, api) {
      const n = api.state.npCourse, c = course(api, n.cid), fee = +api.$("#npFee").value || c.price;
      n.plan = el.dataset.v; api.$("#npPaid").value = n.plan === "full" ? fee : Math.round(fee / c.months);
      R["a-add-patient"](api);
    },
    cTab(el, api) { api.state.cTab = el.dataset.v; R["a-courses"](api); },
    startEnroll(el, api) {
      const c = api.state.courses[0];
      api.state.newEnroll = { pid: el.dataset.id || api.state.patients[0].id, cid: c.id, plan: "monthly" };
      api.$("#enFee").value = c.price; api.$("#enFirst").value = Math.round(c.price / c.months);
      api.go("a-enroll-new");
    },
    enPick(el, api) {
      const n = api.state.newEnroll; n[el.dataset.k] = el.dataset.id;
      if (el.dataset.k === "cid") { const c = course(api, n.cid); api.$("#enFee").value = c.price;
        api.$("#enFirst").value = n.plan === "full" ? c.price : Math.round(c.price / c.months); }
      R["a-enroll-new"](api);
    },
    enPlan(el, api) {
      const n = api.state.newEnroll, c = course(api, n.cid), fee = +api.$("#enFee").value || c.price;
      n.plan = el.dataset.v; api.$("#enFirst").value = n.plan === "full" ? fee : Math.round(fee / c.months);
      R["a-enroll-new"](api);
    },
    saveEnroll(el, api) {
      const n = api.state.newEnroll, c = course(api, n.cid), fee = Math.round(+api.$("#enFee").value) || c.price;
      if (api.state.enrolls.some(e => e.pid === n.pid && e.cid === n.cid && e.status === "active"))
        return api.toast("This patient is already on this course");
      const first = Math.min(fee, Math.max(0, Math.round(+api.$("#enFirst").value) || 0));
      const e = { id: "e" + Date.now(), pid: n.pid, cid: n.cid, start: 0, done: 0, price: fee, plan: n.plan, status: "active",
                  payments: first ? [{ d: 0, amount: first, mode: "Cash" }] : [] };
      api.state.enrolls.push(e); api.state.enrollId = e.id;
      notify(api, e.pid, "✨", "Treatment course started", `You are enrolled in ${c.name} (${money(fee)}).`, "e:" + e.id);
      api.toast(`${patient(api, n.pid).name} started ${c.name}`);
      api.back(); api.go("a-enroll");                      // leave the form, so Back returns where you came from
    },
    saveProgram(el, api) {
      const name = api.$("#progName").value.trim(), months = Math.round(+api.$("#progMonths").value), price = Math.round(+api.$("#progPrice").value);
      if (!name) return api.toast("Enter the program name");
      if (!(months > 0) || !(price > 0)) return api.toast("Enter months and course fee");
      api.state.courses.push({ id: "c" + Date.now(), name, months, price, emoji: api.$('[data-select="pe"].on').textContent,
        did: api.$('[data-select="pdoc"].on').dataset.id, perMonth: +api.$('[data-select="pp"].on').dataset.n,
        desc: api.$("#progDesc").value.trim() || `${months}-month program at Nova Aesthetic Clinic.` });
      ["#progName", "#progMonths", "#progPrice", "#progDesc"].forEach(id => api.$(id).value = "");
      api.state.cTab = "programs"; api.toast(`${name} added`); api.back();
    },
  },
});
